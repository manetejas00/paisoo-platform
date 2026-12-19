"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setStatus("error");
      setMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    // Demo: store locally to simulate subscription capture.
    await new Promise((r) => setTimeout(r, 500));
    try {
      const key = "paisoo_newsletter";
      const existing = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      if (!existing.includes(email.toLowerCase())) {
        existing.push(email.toLowerCase());
        localStorage.setItem(key, JSON.stringify(existing));
      }
      setStatus("success");
      setMsg("You're on the list. We'll send the next Pulse note your way. (Demo: saved locally in this browser.)");
      setEmail("");
    } catch {
      setStatus("error");
      setMsg("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <label htmlFor="newsletter-email" className="label-base text-offwhite/55">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") { setStatus("idle"); setMsg(""); }
          }}
          className="input-base border-white/20 bg-white/5 text-offwhite placeholder:text-offwhite/30 focus:border-lime"
          aria-describedby="newsletter-status"
          required
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 bg-lime px-6 py-3 font-display text-sm font-semibold text-ink transition hover:bg-offwhite disabled:opacity-60 focus-ring"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"} <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
      <div id="newsletter-status" className="mt-3 min-h-[20px] text-sm" aria-live="polite">
        {status === "success" && <p className="text-lime">{msg}</p>}
        {status === "error" && <p className="text-rose-300">{msg}</p>}
      </div>
      <p className="mt-2 text-[11px] leading-5 text-offwhite/35">
        By subscribing, you agree to receive Paisoo updates. No financial advice. Unsubscribe anytime.
      </p>
    </form>
  );
}
