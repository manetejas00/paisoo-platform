import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Disclosures & Risk Warnings", description: "Legal & compliance — Paisoo demonstration legal template." };

export default function Page() {
  return (
    <LegalPage title="Disclosures & Risk Warnings" eyebrow="Legal & compliance" updated="12 April 2026">
      
<h2>Important notice</h2>
<p><strong>Paisoo is a financial research and education platform.</strong> Nothing on this website constitutes investment advice, a personal recommendation, an offer to buy or sell any security, or a solicitation to invest. No adviser-client relationship is created by using Paisoo.</p>
<h2>Regulatory status</h2>
<p><strong>No SEBI registration number is displayed or claimed on this platform.</strong> Paisoo does not present itself as a registered investment adviser, research analyst, stock broker, or portfoliomanager. Regulated research recommendations and paid advisory functionality are disabled until applicable registration and compliance approvals are verified. Users must independently verify the regulatory status of any service before relying on it.</p>
<h2>Market risk</h2>
<p>Investments in securities market are subject to market risks. Read all related documents carefully before investing. The value of investments can fall as well as rise, and you may lose money. Past performance is not indicative of future results.</p>
<h2>Demonstration data</h2>
<p>All market prices, index values, charts, portfolio records, performance figures, and other numeric examples shown on this website are <strong>fictional demonstration data</strong> unless explicitly stated otherwise. They are not live market data, not real prices, and must not be used to make investment decisions. Where licensed live data is connected in a production deployment, the interface will identify the source and any delays.</p>
<h2>Research methodology and limitations</h2>
<p>Research pages on Paisoo show publication dates, analyst details, methodology, risk disclosures and version history. Frameworks simplify reality and may miss regime shifts. Public data can be revised or delayed. Research content is educational and is not a buy, sell, or hold recommendation.</p>
<h2>Calculators and tools</h2>
<p>Financial calculators produce illustrative estimates based only on the assumptions you enter. They assume constant rates and regular contributions or withdrawals. Actual results will vary. Calculator outputs are not guarantees of returns and are not financial advice.</p>
<h2>No testimonials or performance claims</h2>
<p>Paisoo does not publish customer testimonials, rankings, partner logos, or performance statistics that have not been independently verified and approved. The website contains no invented customer quotes or performance claims.</p>
<h2>Third-party links</h2>
<p>Links to external websites are provided for convenience. Paisoo does not endorse or control third-party content and is not responsible for it.</p>
<h2>Contact</h2>
<p>For questions about these disclosures: <a href="mailto:support@paisoo.in">support@paisoo.in</a>. For grievances: <a href="/legal/grievance">Investor Grievance page</a>.</p>

    </LegalPage>
  );
}
