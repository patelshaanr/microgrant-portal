"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";

export default function SubmitPage() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [requestedAmount, setRequestedAmount] = useState(500);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      const data = await apiFetch("/api/proposals", {
        method: "POST",
        body: JSON.stringify({ title, summary, requestedAmount }),
      });
      setMsg(`Submitted! Proposal ID: ${data.proposalId}`);
      setTitle("");
      setSummary("");
      setRequestedAmount(500);
    } catch (err: any) {
      setMsg(err.message ?? "Submit failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">Submit Proposal</h1>

      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border bg-white p-6 shadow-sm">
        <Field label="Title">
          <input
            className="w-full rounded-xl border px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Campus Safety Dashboard"
          />
        </Field>

        <Field label="Summary">
          <textarea
            className="w-full rounded-xl border px-3 py-2"
            rows={6}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="What are you building? Who benefits? What’s the plan?"
          />
        </Field>

        <Field label="Requested Amount (USD)">
          <input
            className="w-48 rounded-xl border px-3 py-2"
            type="number"
            value={requestedAmount}
            onChange={(e) => setRequestedAmount(parseInt(e.target.value || "0", 10))}
          />
        </Field>

        <button
          disabled={loading}
          className="rounded-xl bg-slate-900 px-4 py-2 text-white disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {msg && <p className="text-sm text-slate-700">{msg}</p>}
        <p className="text-xs text-slate-500">
          Note: you must be logged in; this base expects your backend route at <code>/api/proposals</code>.
        </p>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
