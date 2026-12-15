import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { getAdminSession } from "@/lib/admin/auth";
import { AdminLogin } from "./_components/AdminLogin";
import { AdminPanel } from "./_components/AdminPanel";

export const metadata: Metadata = {
  title: "Admin console",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Suspense fallback={<AdminPageFallback />}>
        <AdminGate />
      </Suspense>
    </div>
  );
}

async function AdminGate() {
  // Session verification reads the current time and request cookies, so it must
  // run after the static shell instead of during prerendering.
  await io();
  const session = await getAdminSession();
  if (!session) return <AdminLogin />;
  return <AdminPanel adminId={session.adminId} />;
}

function AdminPageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-xl font-semibold text-ink">Admin console</p>
        <p className="mt-1 text-sm text-ink-muted">Checking your session…</p>
      </div>
    </div>
  );
}
