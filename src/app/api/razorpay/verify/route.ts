import { NextResponse } from "next/server";
import crypto from "crypto";

/** Verifies Razorpay test payment signature when configured. Demo fallback is clearly labelled. */
export async function POST(req: Request) {
  const body = (await req.json()) as {
    razorpay_payment_id?: string;
    razorpay_order_id?: string;
    razorpay_signature?: string;
  };
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = body;
  if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
    return NextResponse.json({ ok: false, error: "Missing payment fields." }, { status: 400 });
  }
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (secret) {
    const expected = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    const expectedBuffer = Buffer.from(expected, "hex");
    const actualBuffer = Buffer.from(razorpay_signature, "hex");
    if (expectedBuffer.length !== actualBuffer.length || !crypto.timingSafeEqual(expectedBuffer, actualBuffer)) {
      return NextResponse.json({ ok: false, error: "Signature mismatch." }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      subscription: {
        id: "sub_" + Math.random().toString(36).slice(2, 10),
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        status: "active",
        startedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        demo: false,
      },
    });
  }
  // Demo verification fallback — clearly labelled, no real payment verified.
  return NextResponse.json({
    ok: true,
    subscription: {
      id: "sub_demo_" + Math.random().toString(36).slice(2, 10),
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      status: "active",
      startedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      demo: true,
    },
  });
}
