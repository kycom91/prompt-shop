"use client";

import { useState } from "react";

interface EmailFormProps {
  type: "prompt" | "custom";
  ctaLabel: string;
}

export default function EmailForm({ type, ctaLabel }: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, type, honeypot }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="py-3 text-center">
        <p className="mb-2 text-sm font-semibold text-white/80">✓ You&apos;re on the list!</p>
        <a
          href="https://instagram.com/davis_cho"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg border border-white/10 px-4 py-2
            text-[11px] text-white/50 transition-colors hover:text-white/80"
        >
          Follow @davis_cho for updates →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
      {/* 허니팟 — 사람 눈에 안 보임, 봇만 채움 */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0 }}
      />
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
