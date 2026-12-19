import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { SignupForm } from "@/components/auth-forms";

export const metadata: Metadata = { title: "Create account", description: "Create a free Paisoo demo account." };

export default function SignupPage() {
  return (
    <AuthShell
      title="Start with Paisoo."
      subtitle="Create an account to explore research, tools, and your dashboard."
      footer={<>Already have an account? <Link href="/login" className="ml-1 font-display font-semibold text-[var(--foreground)] underline underline-offset-2">Log in</Link></>}
    >
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading…</p>}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
