import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/auth-forms";

export const metadata: Metadata = { title: "Log in", description: "Log in to your Paisoo demo account." };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back."
      subtitle="Log in to continue to your Paisoo dashboard."
      footer={<>New to Paisoo? <Link href="/signup" className="ml-1 font-display font-semibold text-[var(--foreground)] underline underline-offset-2">Create an account</Link></>}
    >
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
