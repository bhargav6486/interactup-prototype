import React from "react";
import { AdminConsoleSkeleton } from "./_components/AdminConsoleSkeleton";

/** /admin sits outside the (site) group, so it needs its own loading UI. */
export default function Loading() {
  return <AdminConsoleSkeleton />;
}
