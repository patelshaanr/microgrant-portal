"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function DashboardPage() {
  const [state, setState] = useState<{
    loading: boolean;
    error: string | null;
    data: any | null;
  }>({ loading: true, error: null, data: null });

  useEffect(() => {
    (async () => {
      try {
        // Placeholder: you can implement /api/me or /api/proposals?mine=1 later
        const data = await apiFetch("/api/me", { method: "GET" });
        setState({ loading: false, error: null, data });
      } catch (err: any) {
        setState({ loading: false, error: err.message ?? "Failed", data: null });
      }
    })();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        {state.loading && <p className="text-slate-600">Loading…</p>}
        {state.error && (
          <div className="space-y-2">
            <p className="text-red-600">Error: {state.error}</p>
            <p className="text-sm text-slate-600">
              If you haven’t built <code>/api/me</code> yet, that’s expected. I can write it next.
            </p>
          </div>
        )}
        {state.data && (
          <pre className="overflow-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-50">
            {JSON.stringify(state.data, null, 2)}
          </pre>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Stat title="Proposals" value="—" />
        <Stat title="Reviews" value="—" />
        <Stat title="Avg Score" value="—" />
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-600">{title}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
