"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { useAuth } from "./auth-context";
import type { User } from "@/lib/store";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const res = signIn(email, password);
      setLoading(false);
      if (!res.ok) { setError(res.error || "Could not sign in."); return; }
      router.push(params.get("next") || "/dashboard");
    }, 400);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-5">
        <div>
          <label htmlFor="login-email" className="label-base">Email address</label>
          <input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} className="input-base" placeholder="you@example.com" required />
        </div>
        <div>
          <label htmlFor="login-password" className="label-base">Password</label>
          <div className="relative">
            <input id="login-password" type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} className="input-base pr-12" placeholder="Min. 8 characters" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[var(--foreground)] focus-ring" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>
        {error && <div className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}</div>}
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 bg-ink px-6 py-3.5 font-display text-sm font-semibold text-offwhite transition hover:bg-lime hover:text-ink disabled:opacity-60 focus-ring dark:bg-lime dark:text-ink dark:hover:bg-offwhite">
          {loading ? "Signing in..." : "Log in"} <ArrowRight size={15} />
        </button>
      </div>
      <div className="mt-6 border-t border-[var(--border)] pt-5 text-[12px] leading-6 text-[var(--muted)]">
        <p className="flex items-start gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0" /> Demo authentication: accounts are stored in this browser only. No password is sent to a server or securely hashed. Do not use a real password.</p>
      </div>
    </form>
  );
}

export function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [plan, setPlan] = useState<User["plan"]>("free");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const initialPlan = params.get("plan");
  const initialProduct = params.get("product");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const res = signUp(name, email, password, plan);
      setLoading(false);
      if (!res.ok) { setError(res.error || "Could not create account."); return; }
      router.push("/dashboard");
    }, 400);
  };

  return (
    <form onSubmit={submit} noValidate>
      {(initialPlan || initialProduct) && (
        <div className="mb-5 border border-lime/50 bg-lime/10 px-4 py-3 text-sm text-[var(--foreground)]">
          {initialPlan ? `You selected the ${initialPlan} plan. ` : ""}
          {initialProduct ? `${initialProduct} workspace requested. ` : ""}
          You can upgrade after creating your account.
        </div>
      )}
      <div className="grid gap-5">
        <div>
          <label htmlFor="signup-name" className="label-base">Full name</label>
          <input id="signup-name" type="text" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} className="input-base" placeholder="Your name" required />
        </div>
        <div>
          <label htmlFor="signup-email" className="label-base">Email address</label>
          <input id="signup-email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} className="input-base" placeholder="you@example.com" required />
        </div>
        <div>
          <label htmlFor="signup-password" className="label-base">Create password</label>
          <div className="relative">
            <input id="signup-password" type={show ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} className="input-base pr-12" placeholder="At least 8 characters" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[var(--foreground)] focus-ring" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[var(--muted)]">Demo only — use a throwaway password, not one you use elsewhere.</p>
        </div>
        <div>
          <label htmlFor="signup-plan" className="label-base">Starting plan</label>
          <select id="signup-plan" value={plan} onChange={(e) => setPlan(e.target.value as User["plan"])} className="input-base">
            <option value="free">Free — no payment</option>
            <option value="plus">Plus — paid (checkout after signup)</option>
            <option value="pro">Pro — paid (checkout after signup)</option>
            <option value="elite">Elite — paid (checkout after signup)</option>
          </select>
          <p className="mt-1.5 text-[11px] text-[var(--muted)]">Selecting a paid plan here does not charge you. Complete checkout on the Pricing page.</p>
        </div>
        {error && <div className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}</div>}
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 bg-ink px-6 py-3.5 font-display text-sm font-semibold text-offwhite transition hover:bg-lime hover:text-ink disabled:opacity-60 focus-ring dark:bg-lime dark:text-ink dark:hover:bg-offwhite">
          {loading ? "Creating account..." : "Create account"} <ArrowRight size={15} />
        </button>
      </div>
      <div className="mt-6 border-t border-[var(--border)] pt-5 text-[12px] leading-6 text-[var(--muted)]">
        <p className="flex items-start gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0" /> Demo authentication: accounts are stored in this browser only. No real backend, no secure password storage. Use a throwaway password.</p>
      </div>
    </form>
  );
}
