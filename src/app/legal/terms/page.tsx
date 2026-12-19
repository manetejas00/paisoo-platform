import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Legal — Paisoo demonstration legal template." };

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions" eyebrow="Legal" updated="12 April 2026">
      
<h2>Acceptance</h2>
<p>By accessing this demonstration website, you agree to the terms below. Do not use this website if you do not agree.</p>
<h2>Nature of service</h2>
<p>Paisoo provides financial research and education content, tools, and account features for informational purposes. It does not provide investment advice, brokerage services, portfolio management, or regulated advisory services. Regulated features are disabled pending applicable registration and compliance approvals.</p>
<h2>Demonstration environment</h2>
<p>Accounts, subscriptions, payments, watchlists, portfolios, notifications, and analytics in this build are local demonstrations. No real money moves, no broker is connected, no payment is processed unless Razorpay test keys are explicitly configured, and no invoices are issued.</p>
<h2>User responsibilities</h2>
<p>You must provide accurate information, keep your account secure, and use the platform lawfully. Do not rely on demonstration data for investment decisions. Do not submit real sensitive financial information to this demo.</p>
<h2>Intellectual property</h2>
<p>The Paisoo name, branding, design, and content belong to Paisoo / AVC Dhanam or their respective owners. You may not reproduce or redistribute them without permission.</p>
<h2>Disclaimers and limitation of liability</h2>
<p>Content is provided &quot;as is&quot; without warranties. To the maximum extent permitted by law, Paisoo is not liable for losses arising from use of this website or reliance on demonstration content. See our <a href="/legal/disclosures">Disclosures &amp; Risk Warnings</a>.</p>
<h2>Changes</h2>
<p>These terms may change. The current version will always be published on this page.</p>
<h2>Contact</h2>
<p><a href="mailto:support@paisoo.in">support@paisoo.in</a></p>

    </LegalPage>
  );
}
