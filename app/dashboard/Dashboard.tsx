"use client";

import { useEffect } from "react";
import { MARKUP } from "@/lib/dashboard/markup";

/** Renders the static dashboard shell, then hands it to the (ported) drawing script. */
export default function Dashboard() {
  useEffect(() => {
    import("@/lib/dashboard/client.js").then((m) => m.initDashboard());
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
