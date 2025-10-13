"use client";

import { useState } from "react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; message: string }>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to submit");
      setStatus({ ok: true, message: "Thanks! You're on the list." });
      setEmail("");
      setCompany("");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      setStatus({ ok: false, message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        <input
          type="email"
          required
          placeholder="Work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="sm:col-span-2 w-full rounded-md border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black"
        />
        <input
          type="text"
          placeholder="Company (optional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-black text-white px-5 py-3 text-base font-medium hover:bg-gray-800 disabled:opacity-60"
        >
          {loading ? "Submitting…" : "Request early access"}
        </button>
        {status && (
          <span className={status.ok ? "text-green-600" : "text-red-600"}>{status.message}</span>
        )}
      </div>
      <p className="text-xs text-gray-500">We’ll only use your email to contact you about early access.</p>
    </form>
  );
}