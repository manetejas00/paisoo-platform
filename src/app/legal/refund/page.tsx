import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Refund Policy", description: "Legal — Paisoo demonstration legal template." };

export default function Page() {
  return (
    <LegalPage title="Refund Policy" eyebrow="Legal" updated="12 April 2026">
      
<h2>Demonstration notice</h2>
<p><strong>No real payments are processed in this demonstration.</strong> This policy describes the intended approach for paid plans once production billing is enabled.</p>
<h2>Intended refund approach</h2>
<p>If a technical error causes a duplicate charge, or a paid plan is purchased but access is not provisioned, users may request a refund by contacting support with the payment or order ID. Requests will be reviewed against applicable law and payment-gateway rules.</p>
<h2>Subscription cancellations</h2>
<p>Subscription plans are previews. Contact support with cancellation enquiries. In production, cancellation stops future renewal; access typically continues until the end of the paid period unless applicable law requires otherwise.</p>
<h2>Coupons and complimentary access</h2>
<p>Promotional discounts and complimentary access for eligible AVC Dhanam clients are subject to verification and admin configuration. They are not cash equivalents and are non-transferable.</p>
<h2>How to request a review</h2>
<p>Contact <a href="mailto:support@paisoo.in">support@paisoo.in</a> with your order ID, account email, and a short description of the issue. For formal complaints, use the <a href="/legal/grievance">grievance process</a>.</p>
<h2>Note</h2>
<p>This draft must be reviewed with qualified counsel and aligned with actual billing, tax, and consumer-protection obligations before production.</p>

    </LegalPage>
  );
}
