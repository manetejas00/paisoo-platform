import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy", description: "Legal — Paisoo demonstration legal template." };

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" eyebrow="Legal" updated="12 April 2026">
      
<h2>Scope</h2>
<p>This demonstration policy explains what data the Paisoo prototype handles. Before production, this policy must be updated to reflect the actual data collected, storage locations, retention schedule, and legal obligations under applicable Indian law.</p>
<h2>Information handled in the demo</h2>
<p>Theme preferences and demo newsletter sign-ups may be saved in your browser. Earlier versions may have left local data on this device.</p>
<h2>Data we do not collect in this demo</h2>
<p>No third-party analytics or advertising trackers are configured. No market-data credentials are connected. No KYC documents, bank details, or broker credentials are collected.</p>
<h2>Production intentions</h2>
<p>A production deployment is intended to use Supabase Auth and PostgreSQL with row-level security, encrypted connections, role-based access controls, and audit logs. Razorpay test mode will handle payment processing when keys are configured; card data must not touch Paisoo servers.</p>
<h2>Your controls</h2>
<p>Clear site data in your browser settings to remove local data.</p>
<h2>Retention and deletion</h2>
<p>In production, personal data will be retained only as long as necessary for the service and legal obligations, with a documented deletion process. These processes are not active in this demo.</p>
<h2>Contact</h2>
<p>Privacy questions: <a href="mailto:support@paisoo.in">support@paisoo.in</a>.</p>

    </LegalPage>
  );
}
