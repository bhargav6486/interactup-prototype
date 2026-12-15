"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Database,
  Download,
  FileUp,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  COLLECTION_META,
  COLLECTION_NAMES,
  asAdminRecord,
  getRecordKey,
  type AdminRecord,
  type CollectionName,
  type CollectionSnapshotPayload,
} from "@/lib/admin/types";
import { TABLE_COLUMNS, formatCellValue, getPathValue } from "./field-config";
import { RecordForm } from "./RecordForm";
import { ConfirmDialog } from "./ConfirmDialog";

interface AdminPanelProps {
  adminId: string;
}

type ApiResult =
  | { ok: true; data: CollectionSnapshotPayload }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

interface LoadError {
  collection: CollectionName;
  message: string;
}

interface Toast {
  kind: "success" | "error";
  message: string;
}

const timestampFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function formatTimestamp(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : timestampFormatter.format(date);
}

function recordLabel(collection: CollectionName, item: AdminRecord): string {
  const path =
    collection === "faq"
      ? "question"
      : collection === "chapters"
        ? "college"
        : collection === "initiatives"
          ? "name"
          : "title";
  const value = getPathValue(item, path);
  return typeof value === "string" && value.trim() ? value : getRecordKey(collection, item);
}

function errorMessage(payload: unknown): string {
  const record = asAdminRecord(payload);
  return typeof record.error === "string" ? record.error : "The request failed.";
}

function fieldErrorsFrom(payload: unknown): Record<string, string> | undefined {
  const record = asAdminRecord(payload);
  const raw = record.fieldErrors;
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return undefined;
  const errors: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "string") errors[key] = value;
  }
  return Object.keys(errors).length > 0 ? errors : undefined;
}

export function AdminPanel({ adminId }: AdminPanelProps) {
  const [active, setActive] = useState<CollectionName>("initiatives");
  const [data, setData] = useState<CollectionSnapshotPayload | null>(null);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<Toast | null>(null);

  // undefined = closed, null = create, record = edit
  const [editing, setEditing] = useState<AdminRecord | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<AdminRecord | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [importCandidate, setImportCandidate] = useState<{
    fileName: string;
    items: unknown[];
  } | null>(null);
  const [importBusy, setImportBusy] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await fetch(`/api/admin/content/${active}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.status === 401) {
          setSessionExpired(true);
          return;
        }
        const payload: unknown = await response.json().catch(() => null);
        if (!response.ok) {
          setLoadError({ collection: active, message: errorMessage(payload) });
          return;
        }
        setLoadError(null);
        setData(payload as CollectionSnapshotPayload);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setLoadError({ collection: active, message: "Could not load this collection." });
        }
      }
    })();
    return () => controller.abort();
  }, [active, reloadKey]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function showToast(kind: Toast["kind"], message: string) {
    setToast({ kind, message });
  }

  const activeData = data?.collection === active ? data : null;
  const activeError = loadError?.collection === active ? loadError.message : null;
  const items = useMemo(() => activeData?.items ?? [], [activeData]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => JSON.stringify(item).toLowerCase().includes(query));
  }, [items, search]);

  async function requestSnapshot(
    method: "POST" | "PATCH" | "DELETE",
    url: string,
    body?: unknown
  ): Promise<ApiResult> {
    try {
      const response = await fetch(url, {
        method,
        headers: body === undefined ? undefined : { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: "no-store",
      });
      if (response.status === 401) {
        setSessionExpired(true);
        return { ok: false, error: "Your session expired. Reload to sign in again." };
      }
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        return {
          ok: false,
          error: errorMessage(payload),
          fieldErrors: fieldErrorsFrom(payload),
        };
      }
      return { ok: true, data: payload as CollectionSnapshotPayload };
    } catch {
      return { ok: false, error: "Network error. Please try again." };
    }
  }

  function selectCollection(collection: CollectionName) {
    setActive(collection);
    setSearch("");
    setEditing(undefined);
    setDeleting(null);
    setResetting(false);
    setImportCandidate(null);
  }

  async function handleSave(
    record: AdminRecord
  ): Promise<{ ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> }> {
    const isEdit = editing !== undefined && editing !== null;
    const key = isEdit ? getRecordKey(active, editing) : "";
    const url = isEdit
      ? `/api/admin/content/${active}/${encodeURIComponent(key)}`
      : `/api/admin/content/${active}`;
    const result = await requestSnapshot(isEdit ? "PATCH" : "POST", url, record);
    if (!result.ok) return result;
    setData(result.data);
    setEditing(undefined);
    showToast("success", isEdit ? "Record updated." : "Record created.");
    return { ok: true as const };
  }

  async function confirmDelete() {
    if (!deleting) return;
    setDeleteBusy(true);
    setDeleteError(null);
    const key = getRecordKey(active, deleting);
    const result = await requestSnapshot(
      "DELETE",
      `/api/admin/content/${active}/${encodeURIComponent(key)}`
    );
    setDeleteBusy(false);
    if (!result.ok) {
      setDeleteError(result.error);
      return;
    }
    setData(result.data);
    setDeleting(null);
    showToast("success", "Record deleted.");
  }

  async function confirmReset() {
    setResetBusy(true);
    setResetError(null);
    const result = await requestSnapshot("POST", `/api/admin/content/${active}/reset`);
    setResetBusy(false);
    if (!result.ok) {
      setResetError(result.error);
      return;
    }
    setData(result.data);
    setResetting(false);
    showToast("success", "Collection reset to seed data.");
  }

  function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    void (async () => {
      try {
        const text = await file.text();
        const parsed: unknown = JSON.parse(text);
        const rawItems = Array.isArray(parsed) ? parsed : asAdminRecord(parsed).items;
        if (!Array.isArray(rawItems)) {
          showToast("error", "Import file must contain an array of records or an items array.");
          return;
        }
        setImportError(null);
        setImportCandidate({ fileName: file.name, items: rawItems });
      } catch {
        showToast("error", "That file is not valid JSON.");
      }
    })();
  }

  async function confirmImport() {
    if (!importCandidate) return;
    setImportBusy(true);
    setImportError(null);
    const result = await requestSnapshot("POST", `/api/admin/content/${active}/import`, {
      items: importCandidate.items,
    });
    setImportBusy(false);
    if (!result.ok) {
      setImportError(result.error);
      return;
    }
    setData(result.data);
    setImportCandidate(null);
    showToast(
      "success",
      `Imported ${importCandidate.items.length} record${
        importCandidate.items.length === 1 ? "" : "s"
      }.`
    );
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST", cache: "no-store" }).catch(() => null);
    window.location.reload();
  }

  const meta = activeData?.meta;

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-auto" />
            <span className="rounded-full bg-stage px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-on-dark">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1.5 text-xs font-semibold text-forest sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Signed in as {adminId}
            </span>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-subtle px-4 py-2 text-sm font-semibold text-ink hover:bg-stone"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      {sessionExpired ? (
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-semibold text-ink">Session expired</h1>
          <p className="mt-2 text-sm text-ink-secondary">
            Your admin session is no longer valid. Reload the page to sign in again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[44px] rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-on-dark hover:bg-terracotta-hover"
          >
            Reload
          </button>
        </div>
      ) : (
        <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside aria-label="Collections">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Content
            </p>
            <nav className="mt-2 space-y-1">
              {COLLECTION_NAMES.map((collection) => {
                const isActive = collection === active;
                return (
                  <button
                    key={collection}
                    type="button"
                    onClick={() => selectCollection(collection)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-stage text-on-dark"
                        : "text-ink-secondary hover:bg-stone hover:text-ink"
                    }`}
                  >
                    <span>{COLLECTION_META[collection].label}</span>
                    {isActive && activeData && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                          isActive ? "bg-on-dark/15 text-on-dark" : "bg-stone text-ink-muted"
                        }`}
                      >
                        {activeData.meta.itemCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <p className="mt-4 rounded-xl border border-border-subtle bg-surface/60 px-3 py-3 text-xs leading-relaxed text-ink-muted">
              {COLLECTION_META[active].description}
            </p>
          </aside>

          <section aria-labelledby="admin-collection-heading" className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1
                  id="admin-collection-heading"
                  className="font-display text-2xl font-semibold text-ink sm:text-3xl"
                >
                  {COLLECTION_META[active].label}
                </h1>
                <p className="mt-1 text-sm text-ink-secondary">
                  {meta
                    ? meta.source === "seed"
                      ? `${meta.itemCount} record${meta.itemCount === 1 ? "" : "s"} · seed data (edits create a stored override)`
                      : `${meta.itemCount} record${meta.itemCount === 1 ? "" : "s"} · stored data · last updated ${formatTimestamp(meta.updatedAt)}${meta.updatedBy ? ` by ${meta.updatedBy}` : ""}`
                    : "Loading content…"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReloadKey((value) => value + 1)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-stone"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-on-dark hover:bg-terracotta-hover"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  New {COLLECTION_META[active].singular.toLowerCase()}
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div className="relative min-w-[220px] flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label={`Search ${COLLECTION_META[active].label.toLowerCase()}`}
                  placeholder={`Search ${COLLECTION_META[active].label.toLowerCase()}…`}
                  className="min-h-[42px] w-full rounded-full border border-border-subtle bg-surface pl-10 pr-4 text-sm text-ink outline-none placeholder:text-ink-muted/70 focus:border-terracotta"
                />
              </div>
              <a
                href={`/api/admin/content/${active}/export`}
                download={`interactup-${active}.json`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-stone"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Export
              </a>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-stone"
              >
                <FileUp className="h-4 w-4" aria-hidden="true" />
                Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => {
                  setResetError(null);
                  setResetting(true);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-terracotta hover:bg-terracotta/5"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>

            {activeError && (
              <div
                role="alert"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta"
              >
                <span>{activeError}</span>
                <button
                  type="button"
                  onClick={() => setReloadKey((value) => value + 1)}
                  className="rounded-full bg-terracotta px-3 py-1.5 text-xs font-semibold text-on-dark"
                >
                  Try again
                </button>
              </div>
            )}

            <div className="mt-4 overflow-x-auto rounded-2xl border border-border-subtle bg-surface">
              {!activeData && !activeError ? (
                <div className="space-y-3 p-6" aria-label="Loading records">
                  <div className="h-5 w-1/3 animate-pulse rounded bg-stone" />
                  <div className="h-10 animate-pulse rounded bg-stone/70" />
                  <div className="h-10 animate-pulse rounded bg-stone/70" />
                  <div className="h-10 animate-pulse rounded bg-stone/70" />
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <Database className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-ink">
                    {search.trim()
                      ? "No records match your search."
                      : "This collection has no records yet."}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {search.trim()
                      ? "Clear the search to see everything."
                      : `Create the first ${COLLECTION_META[active].singular.toLowerCase()}.`}
                  </p>
                </div>
              ) : (
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-stone/60 text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    <tr>
                      {TABLE_COLUMNS[active].map((column) => (
                        <th key={column.path} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                          {column.label}
                        </th>
                      ))}
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                        Last updated
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70">
                    {filteredItems.map((item) => {
                      const key = getRecordKey(active, item);
                      const audit = activeData?.audit[key];
                      return (
                        <tr key={key} className="align-top">
                          {TABLE_COLUMNS[active].map((column) => (
                            <td key={column.path} className="max-w-[28rem] px-4 py-3 text-ink-secondary">
                              <span className="line-clamp-2">
                                {formatCellValue(getPathValue(item, column.path))}
                              </span>
                            </td>
                          ))}
                          <td className="whitespace-nowrap px-4 py-3 text-xs text-ink-muted">
                            {audit ? (
                              <>
                                {audit.action} · {formatTimestamp(audit.at)}
                                <br />
                                by {audit.by}
                              </>
                            ) : activeData?.meta.source === "seed" ? (
                              "Seed data"
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditing(item)}
                                aria-label={`Edit ${key}`}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:bg-stone hover:text-ink"
                              >
                                <Pencil className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDeleteError(null);
                                  setDeleting(item);
                                }}
                                aria-label={`Delete ${key}`}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-terracotta hover:bg-terracotta/10"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

            <p className="mt-3 text-xs text-ink-muted">
              Showing {filteredItems.length} of {activeData?.items.length ?? 0} records. Changes are
              written to a server-side JSON store and public pages are revalidated with targeted
              Next.js cache tags.
            </p>
          </section>
        </main>
      )}

      {editing !== undefined && (
        <RecordForm
          key={editing ? `${active}:${getRecordKey(active, editing)}` : `${active}:new`}
          collection={active}
          record={editing}
          onCancel={() => setEditing(undefined)}
          onSubmit={handleSave}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete this record?"
          description={
            <>
              <span className="font-semibold text-ink">{recordLabel(active, deleting)}</span> will
              be removed from the public site. This can be undone only by re-creating the record or
              importing a backup.
            </>
          }
          confirmLabel="Delete record"
          destructive
          busy={deleteBusy}
          error={deleteError}
          onCancel={() => setDeleting(null)}
          onConfirm={confirmDelete}
        />
      )}

      {resetting && (
        <ConfirmDialog
          title="Reset to seed data?"
          description={
            <>
              This removes the stored override for{" "}
              <span className="font-semibold text-ink">{COLLECTION_META[active].label}</span> and
              restores the values from <code>src/data</code>. Export a backup first if you want to
              keep these edits.
            </>
          }
          confirmLabel="Reset collection"
          destructive
          busy={resetBusy}
          error={resetError}
          onCancel={() => setResetting(false)}
          onConfirm={confirmReset}
        />
      )}

      {importCandidate && (
        <ConfirmDialog
          title="Replace collection with import?"
          description={
            <>
              Importing <span className="font-semibold text-ink">{importCandidate.fileName}</span>{" "}
              will replace all {activeData?.items.length ?? 0} current records with{" "}
              {importCandidate.items.length} imported record
              {importCandidate.items.length === 1 ? "" : "s"}. Every record is validated before
              anything is written.
            </>
          }
          confirmLabel="Import and replace"
          busy={importBusy}
          error={importError}
          onCancel={() => setImportCandidate(null)}
          onConfirm={confirmImport}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-[60] max-w-sm rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
            toast.kind === "success"
              ? "border-forest/30 bg-surface text-forest"
              : "border-terracotta/30 bg-surface text-terracotta"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
