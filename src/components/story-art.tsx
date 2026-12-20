import {
  BookOpen, Calculator, ChartCandlestick, CircleHelp, Coins, Compass, FileSearch,
  GraduationCap, Headphones, Landmark, Library, Mail, Map, Megaphone, Newspaper,
  NotebookPen, Radio, Scale, ShieldCheck, Sprout, Target, Timer, Wallet, Wrench,
  type LucideIcon,
} from "lucide-react";

type Scene = [string, LucideIcon, LucideIcon, string, string, string];
const scenes: Record<string, Scene> = {
  trade: ["Before a trade", ChartCandlestick, NotebookPen, "Setup", "Risk limit", "Exit"],
  invest: ["Think long term", Landmark, Sprout, "Business", "Value", "Risks"],
  options: ["Know the risk", Scale, ShieldCheck, "Strike", "Expiry", "Max loss"],
  academy: ["Learn by doing", BookOpen, GraduationCap, "Read", "Practise", "Review"],
  pulse: ["Follow the signal", Radio, Newspaper, "Markets", "Policy", "Earnings"],
  tools: ["Run the numbers", Wrench, Calculator, "SIP", "EMI", "CAGR"],
  research: ["Check the evidence", FileSearch, Scale, "Sources", "Method", "Risks"],
  products: ["Find your path", Map, Compass, "Research", "Learning", "Tools"],
  about: ["Our principles", Compass, BookOpen, "Clarity", "Evidence", "Education"],
  support: ["Ask a question", CircleHelp, Headphones, "Topic", "Details", "Email"],
  lessons: ["Start with the basics", Library, NotebookPen, "Money", "Markets", "Options"],
  calculators: ["Plan a goal", Coins, Target, "Amount", "Time", "Rate"],
  news: ["Behind the headline", Megaphone, FileSearch, "Source", "Date", "Context"],
  pricing: ["Compare plans", Wallet, Scale, "Invest", "Options", "Private"],
  newsletter: ["Market notes", Timer, Mail, "News", "Ideas", "Lessons"],
};

export function StoryArt({ scene }: { scene: string }) {
  const data = scenes[scene];
  if (!data) return null;
  const [caption, First, Second, ...labels] = data;
  return (
    <svg viewBox="0 0 640 350" role="img" aria-label={`${caption}: ${labels.join(", ")}`}
      className="mx-auto block w-full max-w-xl" fill="#fffef5" stroke="#20261e"
      strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" color="#20261e">
      <path fill="#eff8d9" stroke="none" d="M44 211C35 98 119 39 260 85S488 4 567 60 565 155 603 213 552 328 401 312 57 363 44 211Z"/>
      <text x="38" y="64" transform="rotate(-8 38 64)" fontFamily="Bradley Hand,Segoe Print,cursive"
        fontStyle="italic" fontSize="25" fill="#20261e" stroke="#fffef5" strokeWidth="6" paintOrder="stroke">{caption}</text>
      <g transform="rotate(-17 146 184)">
        <path fill="#20261e" d="M56 109 219 106 218 258 54 256Z"/>
        <path d="M45 90 186 92 183 229 43 227Z"/>
        <First x="75" y="110" size={78} strokeWidth={1.3}/>
        <path d="M72 202H151M72 213H124"/>
      </g>
      <g transform="rotate(14 210 210)">
        <path d="M152 135 275 133 278 288 153 290Z"/>
        <circle cx="215" cy="196" r="46" fill="#c7fa75" stroke="none"/>
        <Second x="180" y="161" size={70} strokeWidth={1.35}/>
        <path d="M177 255H253M177 268H230"/>
        <path fill="#20261e" d="M188 125H237V142H188Z"/>
      </g>
      <path stroke="#64951c" fill="none" strokeWidth="4" d="M292 162C342 126 353 224 412 180M396 172 413 179 407 197M583 137 598 119M591 156 613 153M589 174 607 185"/>
      {labels.map((label,i) => (
        <g key={label} transform={`translate(436 ${72+77*i}) rotate(${i===1?2:-2})`}>
          <path fill={i===1?"#fffef5":"#c7fa75"} d="M0 5Q0 0 6 0H47L55 9H126Q132 9 132 15V54Q132 59 125 59H6Q0 59 0 53Z"/>
          <path fill="none" d="M2 56 9 19Q10 15 15 15H131"/>
          <text x="70" y="44" textAnchor="middle" stroke="none" fill="#20261e" fontFamily="Arial,sans-serif" fontSize="19">{label}</text>
        </g>
      ))}
    </svg>
  );
}

export function StoryIntro({ scene, children }: { scene: string; children: React.ReactNode }) {
  return (
    <div className="container-shell grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>{children}</div>
      <StoryArt scene={scene} />
    </div>
  );
}
