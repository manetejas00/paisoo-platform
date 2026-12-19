"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { plans, type PlanId } from "@/data/site";
import { Check, ArrowUpRight, Tag as TagIcon } from "lucide-react";
import { useAuth } from "./auth-context";
import { cn } from "@/lib/utils";
import { loadRazorpayScript, createTestOrder, verifyTestPayment } from "@/lib/billing";
import { updateUser } from "@/lib/store";

export function PricingClient() {
  const params = useSearchParams();
  const initialPlan = (params.get("plan") as PlanId) || "pro";
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const [selected, setSelected] = useState<PlanId>(plans.some((p) => p.id === initialPlan) ? initialPlan : "pro");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "info">("idle");
  const [msg, setMsg] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const { user, signOut, refresh } = useAuth();

  const recordLocalPlan = (id: PlanId) => {
    updateUser({ plan: id });
    refresh();
  };

  useEffect(() => {
    if (params.get("plan") && plans.some((p) => p.id === params.get("plan"))) {
      setSelected(params.get("plan") as PlanId);
    }
  }, [params]);

  const plan = plans.find((p) => p.id === selected)!;
  const price = cycle === "monthly" ? plan.priceMonthly : plan.priceYearly;
  const discounted = couponApplied ? Math.round(price * 0.9) : price;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "PAISOO10") {
      setCouponApplied(true);
      setStatus("success");
      setMsg("Coupon PAISOO10 applied: 10% off (demo coupon).");
    } else {
      setCouponApplied(false);
      setStatus("error");
      setMsg("Invalid coupon. Try PAISOO10 (demo coupon).");
    }
  };

  const checkout = async (id: PlanId) => {
    setSelected(id);
    if (id === "free") {
      if (!user) {
        setStatus("info");
        setMsg("Create a free account to start. No payment needed.");
        return;
      }
      setStatus("success");
      setMsg(`You're already on the ${user.plan === "free" ? "Free" : user.plan} plan in this demo. Free plan needs no payment.`);
      return;
    }
    if (!user) {
      setStatus("info");
      setMsg("Create an account or log in to continue to checkout. Your plan choice is preserved in the URL.");
      return;
    }
    setStatus("loading");
    setMsg("");
    try {
      const loaded = await loadRazorpayScript();
      const p = plans.find((x) => x.id === id)!;
      const amount = cycle === "monthly" ? p.priceMonthly : p.priceYearly;
      const order = await createTestOrder({ planId: id, cycle, amount, email: user.email });

      if (!loaded || !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
        // No Razorpay key configured: simulate test checkout locally.
        await new Promise((r) => setTimeout(r, 700));
        const verified = verifyTestPayment(order.orderId, "demo_payment_" + Date.now());
        localStorage.setItem("paisoo_subscription", JSON.stringify(verified));
        recordLocalPlan(id);
        setStatus("success");
        setMsg("Demo checkout complete. Subscription state updated locally (no real payment). Configure Razorpay test keys for real test-mode checkout.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Paisoo — Powered by AVC Dhanam",
        description: `${p.name} plan (${cycle})`,
        order_id: order.orderId,
        handler: async (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          try {
            const verified = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            }).then((r) => r.json());
            if (verified.ok) {
              localStorage.setItem("paisoo_subscription", JSON.stringify(verified.subscription));
              recordLocalPlan(id);
              setStatus("success");
              setMsg("Payment verified in test mode. Subscription updated locally.");
            } else {
              setStatus("error");
              setMsg("Payment verification failed. Contact support with your order ID.");
            }
          } catch {
            setStatus("error");
            setMsg("Could not verify payment. Please contact support.");
          }
        },
        modal: { ondismiss: () => { setStatus("idle"); setMsg("Checkout closed. No payment was taken."); } },
        theme: { color: "#D8F36A" },
      };
      const Razorpay = (window as unknown as { Razorpay: new (o: unknown) => { open: () => void } }).Razorpay;
      new Razorpay(options).open();
    } catch (e) {
      setStatus("error");
      setMsg(e instanceof Error ? e.message : "Checkout could not start. Please try again.");
    }
  };

  return (
    <>
      <div className="mt-10 inline-flex border border-[var(--border)] bg-[var(--card)] p-1" role="group" aria-label="Billing cycle">
        {(["monthly", "yearly"] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCycle(c)}
            aria-pressed={cycle === c}
            className={cn(
              "px-5 py-2.5 font-display text-[13px] font-semibold transition focus-ring",
              cycle === c ? "bg-ink text-offwhite dark:bg-lime dark:text-ink" : "text-[var(--muted)] hover:text-[var(--foreground)]"
            )}
          >
            {c === "monthly" ? "Monthly" : "Yearly"}
            {c === "yearly" && <span className="ml-2 text-[10px] text-lime">SAVE</span>}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-4">
        {plans.map((p) => {
          const pr = cycle === "monthly" ? p.priceMonthly : p.priceYearly;
          const active = selected === p.id;
          return (
            <div
              key={p.id}
              className={cn(
                "relative flex h-full flex-col border p-6 transition",
                p.featured ? "border-lime bg-ink text-offwhite shadow-glow" : active ? "border-[var(--foreground)]/40 bg-[var(--card)]" : "border-[var(--border)] bg-[var(--card)]"
              )}
            >
              {p.featured && <span className="absolute -top-3 left-6 bg-lime px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-ink">Most popular</span>}
              {active && !p.featured && <span className="absolute -top-3 left-6 bg-[var(--foreground)] px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--background)]">Selected</span>}
              <div className="flex items-center justify-between gap-3">
                <p className={cn("font-display text-[11px] font-semibold uppercase tracking-[0.18em]", p.featured ? "text-offwhite/60" : "text-[var(--muted)]")}>{p.name}</p>
                {p.featured && <span className="h-2 w-2 rounded-full bg-lime" />}
              </div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className={cn("font-display text-4xl font-semibold tracking-[-0.03em]", p.featured ? "text-offwhite" : "text-[var(--foreground)]")}>{pr === 0 ? "₹0" : `₹${pr.toLocaleString("en-IN")}`}</span>
                <span className={cn("text-sm", p.featured ? "text-offwhite/55" : "text-[var(--muted)]")}>/{cycle === "monthly" ? "month" : "year"}</span>
              </div>
              <p className={cn("mt-4 text-sm leading-7", p.featured ? "text-offwhite/70" : "text-[var(--muted)]")}>{p.description}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check size={15} className={cn("mt-0.5 shrink-0", p.featured ? "text-lime" : "text-[var(--foreground)]")} />
                    <span className={p.featured ? "text-offwhite/80" : "text-[var(--muted)]"}>{f}</span>
                  </li>
                ))}
              </ul>
              {p.note && <p className={cn("mt-5 text-[11px] leading-5", p.featured ? "text-offwhite/45" : "text-[var(--muted)]")}>{p.note}</p>}
              <button
                onClick={() => checkout(p.id)}
                className={cn(
                  "mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-sm font-semibold transition focus-ring",
                  p.featured ? "bg-lime text-ink hover:bg-offwhite" : "border border-[var(--border)] text-[var(--foreground)] hover:bg-ink hover:text-offwhite dark:hover:bg-lime dark:hover:text-ink"
                )}
              >
                {p.id === "free" ? p.cta : `Choose ${p.name}`} <ArrowUpRight size={15} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Checkout summary</p>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-[var(--muted)]">Plan</span><span className="font-medium">{plan.name} · {cycle}</span></div>
            <div className="flex justify-between"><span className="text-[var(--muted)]">Base price</span><span className="tabular-nums">₹{price.toLocaleString("en-IN")}</span></div>
            {couponApplied && <div className="flex justify-between text-lime"><span>PAISOO10 discount</span><span>-₹{(price - discounted).toLocaleString("en-IN")}</span></div>}
            <div className="flex justify-between border-t border-[var(--border)] pt-3 font-display text-lg font-semibold"><span>Total</span><span className="tabular-nums">₹{discounted.toLocaleString("en-IN")}</span></div>
          </div>
          <div className="mt-5">
            <label htmlFor="coupon" className="label-base">Promo code</label>
            <div className="flex gap-2">
              <input id="coupon" value={coupon} onChange={(e) => { setCoupon(e.target.value); setCouponApplied(false); }} placeholder="Try PAISOO10" className="input-base" />
              <button onClick={applyCoupon} className="shrink-0 border border-[var(--border)] px-4 font-display text-sm font-semibold hover:border-[var(--foreground)] focus-ring">Apply</button>
            </div>
            <p className="mt-2 text-[11px] text-[var(--muted)]">Demo coupon: PAISOO10 (10% off). No real discount or charge is applied.</p>
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="flex items-center gap-2"><TagIcon size={16} /><p className="font-display text-sm font-semibold">Payment & access status</p></div>
          <div className="mt-5 space-y-3 text-sm" aria-live="polite">
            {status === "idle" && <p className="text-[var(--muted)]">Select a plan and click its button to see the checkout flow. Razorpay runs in test mode when keys are configured.</p>}
            {status === "loading" && <p className="text-[var(--muted)]">Starting checkout…</p>}
            {status === "info" && <p className="text-amber-600 dark:text-amber-400">{msg}</p>}
            {status === "success" && <p className="text-emerald-600 dark:text-emerald-400">{msg}</p>}
            {status === "error" && <p className="text-rose-600 dark:text-rose-400">{msg}</p>}
          </div>
          <div className="mt-6 border-t border-[var(--border)] pt-5 text-[12px] leading-6 text-[var(--muted)]">
            <p><span className="font-semibold text-[var(--foreground)]">Razorpay:</span> test-mode integration. No live payments. Order creation/verification happen server-side.</p>
            <p className="mt-2"><span className="font-semibold text-[var(--foreground)]">Subscription:</span> stored locally in this demo. Production: managed in Supabase/PostgreSQL with invoices, expiry, renewals, coupons, and AVC Dhanam client complimentary access.</p>
            {user && <p className="mt-2">Signed in as {user.email} · current plan <span className="capitalize">{user.plan}</span></p>}
            <div className="mt-4 flex flex-wrap gap-4">
              <Link href="/dashboard/subscription" className="underline underline-offset-2 hover:text-[var(--foreground)]">Manage subscription</Link>
              <Link href="/support" className="underline underline-offset-2 hover:text-[var(--foreground)]">Need help?</Link>
              {user && <button onClick={() => { signOut(); setStatus("idle"); setMsg("Signed out."); }} className="underline underline-offset-2 hover:text-[var(--foreground)]">Sign out</button>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
