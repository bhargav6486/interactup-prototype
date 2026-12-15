"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { AdminRecord, CollectionName } from "@/lib/admin/types";
import {
  FIELD_CONFIGS,
  formValuesToRecord,
  recordToFormValues,
  type FormValues,
} from "./field-config";

type SaveResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

interface RecordFormProps {
  collection: CollectionName;
  record: AdminRecord | null;
  onCancel: () => void;
  onSubmit: (record: AdminRecord) => Promise<SaveResult>;
}

const inputClass =
  "min-h-[44px] w-full rounded-xl border border-border-subtle bg-ivory px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-terracotta";

export function RecordForm({ collection, record, onCancel, onSubmit }: RecordFormProps) {
  const fields = FIELD_CONFIGS[collection];
  const [values, setValues] = useState<FormValues>(() =>
    recordToFormValues(collection, record)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isEditing = Boolean(record);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !busy) onCancel();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [busy, onCancel]);

  function updateValue(path: string, value: string | boolean) {
    setValues((previous) => ({ ...previous, [path]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setErrors({});
    setFormError(null);
    const result = await onSubmit(formValuesToRecord(collection, values));
    if (result.ok) return;
    setBusy(false);
    setErrors(result.fieldErrors ?? {});
    setFormError(result.error);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-stage/50 p-4 py-10">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-record-form-title"
        className="w-full max-w-2xl rounded-2xl border border-border-subtle bg-surface shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
          <div>
            <h2 id="admin-record-form-title" className="font-display text-xl font-semibold text-ink">
              {isEditing ? "Edit record" : "Create record"}
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Validation runs on the server before anything is saved.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            aria-label="Close form"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle text-ink-muted hover:bg-stone disabled:opacity-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {formError && (
            <p
              role="alert"
              className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta"
            >
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const inputId = `admin-field-${field.path.replace(/[^a-z0-9]+/gi, "-")}`;
              const error = errors[field.path];
              const wide = field.type === "textarea";
              const rawValue = values[field.path];
              const textValue = typeof rawValue === "string" ? rawValue : "";
              return (
                <div
                  key={field.path}
                  className={`${wide ? "sm:col-span-2" : ""} ${
                    field.type === "checkbox" ? "flex items-center pt-6" : ""
                  }`}
                >
                  {field.type === "checkbox" ? (
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-ink">
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={values[field.path] === true}
                        onChange={(event) => updateValue(field.path, event.target.checked)}
                        className="h-4 w-4 rounded border-border-subtle accent-terracotta"
                      />
                      {field.label}
                    </label>
                  ) : (
                    <>
                      <label
                        htmlFor={inputId}
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted"
                      >
                        {field.label}
                        {field.required && <span className="text-terracotta"> *</span>}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          id={inputId}
                          value={textValue}
                          onChange={(event) => updateValue(field.path, event.target.value)}
                          rows={3}
                          required={field.required}
                          placeholder={field.placeholder}
                          className={`${inputClass} min-h-[92px] resize-y`}
                        />
                      ) : field.type === "select" ? (
                        <select
                          id={inputId}
                          value={textValue}
                          onChange={(event) => updateValue(field.path, event.target.value)}
                          required={field.required}
                          className={inputClass}
                        >
                          {field.options?.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={inputId}
                          type="text"
                          value={textValue}
                          onChange={(event) => updateValue(field.path, event.target.value)}
                          required={field.required}
                          placeholder={field.placeholder}
                          className={inputClass}
                        />
                      )}
                      {field.help && !error && (
                        <p className="mt-1 text-xs text-ink-muted">{field.help}</p>
                      )}
                      {error && (
                        <p role="alert" className="mt-1 text-xs font-semibold text-terracotta">
                          {error}
                        </p>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className="min-h-[44px] rounded-full border border-border-subtle px-5 py-2 text-sm font-semibold text-ink hover:bg-stone disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="min-h-[44px] rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover disabled:opacity-60"
            >
              {busy ? "Saving…" : isEditing ? "Save changes" : "Create record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
