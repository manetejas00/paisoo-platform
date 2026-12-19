/** Demo billing helpers. No real payments are processed. */

export type TestOrder = {
  orderId: string;
  amount: number;
  currency: "INR";
  planId: string;
  cycle: "monthly" | "yearly";
  demo: boolean;
  createdAt: string;
};

export async function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if ((window as unknown as { Razorpay?: unknown }).Razorpay) return true;
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function createTestOrder(input: {
  planId: string;
  cycle: "monthly" | "yearly";
  amount: number;
  email: string;
}): Promise<TestOrder> {
  const res = await fetch("/api/razorpay/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Could not create test order.");
  return res.json();
}

export function verifyTestPayment(orderId: string, paymentId: string) {
  const sub = {
    id: "sub_demo_" + Math.random().toString(36).slice(2, 9),
    orderId,
    paymentId,
    status: "active",
    startedAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    demo: true,
  };
  localStorage.setItem("paisoo_subscription", JSON.stringify(sub));
  return sub;
}
