import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { getAdminSession } from "@/lib/admin/auth";
import { AdminLogin } from "./_components/AdminLogin";
import { AdminPanel } from "./_components/AdminPanel";
import { AdminConsoleSkeleton } from "./_components/AdminConsoleSkeleton";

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
  // Same skeleton as admin/loading.tsx so the flash is consistent.
  return <AdminConsoleSkeleton />;
}
