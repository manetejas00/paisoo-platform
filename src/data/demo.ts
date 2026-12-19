/**
 * DEMONSTRATION DATA ONLY.
 * All prices, figures, statistics and names below are fictional/sample data
 * for product demonstration. They are NOT real market data, NOT investment
 * advice, and NOT indicative of any actual performance.
 */

export const demoTicker = [
  { symbol: "NIFTY 50", value: "22,480.50", change: "+0.84%", up: true },
  { symbol: "SENSEX", value: "74,120.30", change: "+0.71%", up: true },
  { symbol: "BANKNIFTY", value: "48,210.15", change: "-0.22%", up: false },
  { symbol: "INDIA VIX", value: "13.42", change: "-2.10%", up: false },
  { symbol: "NIFTY IT", value: "35,860.00", change: "+1.12%", up: true },
  { symbol: "USD/INR", value: "83.42", change: "+0.05%", up: true },
  { symbol: "GOLD (10g)", value: "72,450", change: "+0.33%", up: true },
  { symbol: "CRUDE", value: "6,820", change: "-0.90%", up: false },
];

export type ResearchStatus = "Published" | "Under review" | "Updated" | "Archived";

export const researchReports = [
  {
    slug: "india-consumer-resilience-framework",
    title: "India Consumer Resilience: A Framework for Reading Demand",
    category: "Thematic",
    sector: "Consumer",
    status: "Published" as ResearchStatus,
    date: "2026-04-12",
    updated: "2026-04-18",
    analyst: "A. Mehta (Research Analyst — name placeholder)",
    readTime: "8 min read",
    access: "free" as const,
    summary:
      "A structured way to track demand durability across urban and value segments. Educational framework — not a recommendation.",
    tags: ["Framework", "Consumer", "Long-form"],
    methodology: [
      "Define the demand signal (volume, mix, pricing).",
      "Map signals to company disclosures and public filings.",
      "Stress-test with macro inputs (inflation, rates, credit growth).",
      "Document assumptions and invalidate conditions.",
    ],
    risks: [
      "Frameworks simplify reality and may miss regime shifts.",
      "Public data can be revised or delayed.",
      "This is educational material, not investment advice or a recommendation.",
    ],
  },
  {
    slug: "rate-sensitivity-playbook",
    title: "Rate Sensitivity Playbook: How to Think About Duration in Equities",
    category: "Strategy",
    sector: "Cross-sector",
    status: "Updated" as ResearchStatus,
    date: "2026-03-28",
    updated: "2026-04-10",
    analyst: "R. Iyer (Research Analyst — name placeholder)",
    readTime: "11 min read",
    access: "plus" as const,
    summary:
      "An educational playbook on reading rate sensitivity across sectors. Includes a checklist and risk flags.",
    tags: ["Rates", "Strategy", "Checklist"],
    methodology: [
      "Identify cash-flow duration proxies.",
      "Compare balance-sheet leverage and refinancing windows.",
      "Track relative performance across rate regimes (historical context).",
      "Flag invalidation triggers.",
    ],
    risks: [
      "Historical relationships can break.",
      "Not a buy/sell/hold recommendation.",
      "Past patterns do not guarantee future outcomes.",
    ],
  },
  {
    slug: "options-risk-defined-primer",
    title: "Risk-Defined Options: A Primer on Thinking in Payoffs",
    category: "Options education",
    sector: "Derivatives",
    status: "Published" as ResearchStatus,
    date: "2026-04-05",
    updated: "2026-04-05",
    analyst: "S. Kulkarni (Research Analyst — name placeholder)",
    readTime: "6 min read",
    access: "pro" as const,
    summary:
      "How to read payoff diagrams, define max loss, and avoid undefined-risk mistakes. Purely educational.",
    tags: ["Options", "Risk", "Primer"],
    methodology: [
      "Start with max loss, not max profit.",
      "Map payoff at expiry and before expiry (conceptually).",
      "Account for costs, slippage, and liquidity.",
      "Write an exit plan before entry.",
    ],
    risks: [
      "Options are complex and can result in total loss of premium.",
      "Leverage magnifies losses.",
      "Educational content only — not a recommendation or solicitation.",
    ],
  },
  {
    slug: "weekly-market-structure-note",
    title: "Weekly Market Structure Note: Reading Breadth Without Noise",
    category: "Market note",
    sector: "Markets",
    status: "Published" as ResearchStatus,
    date: "2026-04-19",
    updated: "2026-04-19",
    analyst: "Paisoo Research Desk (demo)",
    readTime: "5 min read",
    access: "free" as const,
    summary:
      "A sample weekly note showing how Paisoo structures breadth, participation, and risk context. Demo content.",
    tags: ["Weekly", "Breadth", "Demo"],
    methodology: [
      "Observe participation (advancers/decliners, sector breadth).",
      "Track volatility context.",
      "Separate signal from headline noise.",
      "State what would change the view.",
    ],
    risks: [
      "Short-term market structure is noisy.",
      "Sample note for demonstration only.",
    ],
  },
];

export const newsItems = [
  {
    id: "n1",
    title: "How to read a quarterly result without getting lost in the headline",
    source: "Paisoo Pulse",
    time: "2h ago",
    tag: "Education",
    summary: "A plain-language checklist for separating signal from spin in earnings season. (Demo content)",
  },
  {
    id: "n2",
    title: "Understanding index rebalances: what actually changes for you",
    source: "Paisoo Pulse",
    time: "5h ago",
    tag: "Markets",
    summary: "Index changes create flows, not fundamentals. Here's a calm way to think about them. (Demo content)",
  },
  {
    id: "n3",
    title: "The difference between saving, investing, and speculating",
    source: "Paisoo Academy",
    time: "Yesterday",
    tag: "Basics",
    summary: "Three buckets, three time horizons, three risk profiles. Know which one you're in. (Demo content)",
  },
  {
    id: "n4",
    title: "A checklist before you place your first options trade",
    source: "Paisoo Options",
    time: "2 days ago",
    tag: "Options",
    summary: "Max loss, exit plan, position size, liquidity — the non-negotiables. (Demo content)",
  },
];

export const academyModules = [
  {
    id: "a1",
    level: "Beginner",
    title: "Money foundations",
    lessons: 6,
    duration: "45 min",
    description: "Saving, inflation, compounding, and building a base before you chase returns.",
    progress: 0,
  },
  {
    id: "a2",
    level: "Beginner",
    title: "How the Indian market works",
    lessons: 8,
    duration: "70 min",
    description: "Exchanges, indices, brokers, orders, and what actually happens when you hit buy.",
    progress: 0,
  },
  {
    id: "a3",
    level: "Intermediate",
    title: "Reading a business",
    lessons: 10,
    duration: "2 hr",
    description: "Revenue, margins, cash flow, and the questions that matter more than the stock price.",
    progress: 0,
  },
  {
    id: "a4",
    level: "Intermediate",
    title: "Risk & position sizing",
    lessons: 7,
    duration: "55 min",
    description: "How much to risk, where to be wrong, and why survival comes before returns.",
    progress: 0,
  },
  {
    id: "a5",
    level: "Advanced",
    title: "Options, defined risk",
    lessons: 9,
    duration: "1.5 hr",
    description: "Payoffs, Greeks intuition, and building strategies where you know the max loss.",
    progress: 0,
  },
];

export const watchlistDemo = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2942.5, change: 1.24, note: "Demo price" },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1528.1, change: -0.42, note: "Demo price" },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 4120.0, change: 0.88, note: "Demo price" },
  { symbol: "INFY", name: "Infosys", price: 1512.75, change: 1.56, note: "Demo price" },
  { symbol: "ITC", name: "ITC", price: 428.3, change: -0.15, note: "Demo price" },
];

export const marketIndices = [
  { name: "NIFTY 50", value: 22480.5, change: 0.84, series: [22120,22180,22140,22260,22310,22280,22390,22410,22360,22480] },
  { name: "SENSEX", value: 74120.3, change: 0.71, series: [73200,73350,73280,73550,73700,73650,73900,73980,73850,74120] },
  { name: "BANK NIFTY", value: 48210.15, change: -0.22, series: [48600,48520,48650,48480,48550,48400,48350,48320,48280,48210] },
  { name: "NIFTY IT", value: 35860.0, change: 1.12, series: [35100,35200,35280,35350,35420,35500,35580,35650,35740,35860] },
];
