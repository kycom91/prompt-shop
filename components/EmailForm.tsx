"use client";

import { useState } from "react";

interface EmailFormProps {
  formId: string;
  ctaLabel: string;
}

export default function EmailForm({ formId, ctaLabel }: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="py-3 text-center text-sm text-white/60">
        ✓ You&apos;re on the list!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg px-3 py-2.5 text-sm
          bg-white/[0.04] border border-white/[0.08]
          text-white placeholder:text-white/25
          focus:outline-none focus:border-white/20"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg py-2.5 text-sm font-bold
          bg-white text-black
          disabled:opacity-50 active:scale-[0.98] transition-transform"
      >
        {status === "loading" ? "..." : ctaLabel}
      </button>
      {status === "error" && (
        <p className="text-center text-xs text-red-400">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}
