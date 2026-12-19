import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Investor Grievance", description: "Legal & compliance — Paisoo demonstration legal template." };

export default function Page() {
  return (
    <LegalPage title="Investor Grievance" eyebrow="Legal & compliance" updated="12 April 2026">
      
<h2>How to raise a grievance</h2>
<p>If you have a complaint about Paisoo, email <a href="mailto:grievance@paisoo.in">grievance@paisoo.in</a> with: your name, account email (if any), a description of the issue, dates, and any relevant order or reference ID. This address is a placeholder in this demonstration and is not currently monitored.</p>
<h2>What to expect</h2>
<p>In a production deployment, Paisoo intends to acknowledge grievances, assign an owner, review the matter, and provide a written response within a defined timeline. The demo environment has no grievance officer assigned and does not provide a binding resolution.</p>
<h2>Scope</h2>
<p>This process covers complaints about Paisoo&apos;s website experience, account access, billing records, content clarity, and service conduct. It does not resolve disputes between you and a third-party broker, exchange, or issuer.</p>
<h2>Regulatory status</h2>
<p>No SEBI registration number is claimed. Paisoo is not presenting itself as a registered market intermediary in this demonstration. If you have a complaint about a regulated entity, contact that entity directly and use its official grievance mechanism.</p>
<h2>Escalation</h2>
<p>Information about appropriate external escalation forums will be provided in production where applicable, after regulatory status and obligations are verified. Nothing in this demo prevents you from approaching any forum available to you under law.</p>

    </LegalPage>
  );
}
