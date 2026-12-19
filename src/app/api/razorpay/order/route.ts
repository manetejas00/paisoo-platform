import { NextResponse } from "next/server";
import { plans, type PlanId } from "@/data/site";

/** Creates a Razorpay test order when credentials are present; otherwise returns a clearly-labelled demo order. */
export async function POST(req: Request) {
  let body: { planId?: string; cycle?: "monthly" | "yearly"; email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }
  const { planId, cycle = "monthly", email = "" } = body;
  const plan = plans.find((item) => item.id === planId);
  if (!plan || plan.id === "free" || !["monthly", "yearly"].includes(cycle) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid order request." }, { status: 400 });
  }
  // Never trust a price supplied by the browser. Derive the amount from server configuration.
  const amount = cycle === "yearly" ? plan.priceYearly : plan.priceMonthly;
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "This plan is not available for checkout." }, { status: 400 });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (keyId && keySecret) {
    try {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const res = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(amount * 100),
          currency: "INR",
          receipt: `paisoo_${Date.now()}`,
          notes: { planId: plan.id satisfies PlanId, cycle, email, environment: "test" },
        }),
      });
      const data = await res.json();
      if (!res.ok) return NextResponse.json({ error: data?.error?.description || "Razorpay order failed." }, { status: 502 });
      return NextResponse.json({
        orderId: data.id,
        amount: data.amount,
        currency: data.currency,
        planId,
        cycle,
        demo: false,
        createdAt: new Date().toISOString(),
      });
    } catch {
      return NextResponse.json({ error: "Payment gateway unavailable." }, { status: 502 });
    }
  }

  // Demo mode: no credentials configured. Label clearly.
  return NextResponse.json({
    orderId: "order_demo_" + Math.random().toString(36).slice(2, 12),
    amount: Math.round(amount * 100),
    currency: "INR",
    planId,
    cycle,
    demo: true,
    createdAt: new Date().toISOString(),
  });
}
