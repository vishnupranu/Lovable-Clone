import { useState } from "react";
import { Link } from "react-router-dom";

type Plan = {
  name: string;
  price: string;
  per: string;
  blurb: string;
  highlight?: boolean;
  cta: string;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    per: "forever",
    blurb: "For individuals getting started with AI building.",
    cta: "Start for free",
    features: [
      "5 daily credits (up to 30/month)",
      "Public projects",
      "Lovable Cloud (basic)",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$25",
    per: "per month",
    blurb: "Designed for fast-moving teams building together in real time.",
    highlight: true,
    cta: "Upgrade to Pro",
    features: [
      "100 monthly credits",
      "5 daily credits (up to 150/month)",
      "Usage-based Cloud + AI",
      "Credit rollovers",
      "Unlimited lovable.app domains",
      "Custom domains",
      "Remove the Lovable badge",
      "User roles & permissions",
    ],
  },
  {
    name: "Business",
    price: "$50",
    per: "per month",
    blurb: "Advanced controls and power features for growing departments.",
    cta: "Upgrade to Business",
    features: [
      "Everything in Pro",
      "Internal publish",
      "SSO",
      "Team workspace",
      "Design templates",
      "Role-based access",
      "Security center",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    per: "platform fee",
    blurb: "Built for large orgs needing flexibility, scale, and governance.",
    cta: "Contact sales",
    features: [
      "Everything in Business",
      "Volume-based credit pricing",
      "Dedicated support",
      "SCIM & audit logs",
      "Custom connectors",
      "Publishing & sharing controls",
    ],
  },
];

const faqs = [
  { q: "What is Lovable and how does it work?", a: "Lovable is an AI app builder. Describe what you want in plain English and Lovable generates a working full-stack app you can edit, preview, and deploy." },
  { q: "What does the free plan include?", a: "The free plan gives you daily credits to explore building apps, public projects, and access to the community." },
  { q: "What is a credit?", a: "A credit represents one AI build/edit request. Plans include monthly and daily credit allowances that can roll over on paid tiers." },
  { q: "Who owns the projects and code?", a: "You do. Your code can be exported to GitHub and deployed anywhere." },
  { q: "Do you offer a student discount?", a: "Yes — verify your student status to get up to 50% off Lovable Pro." },
];

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-emerald-500">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-20 text-center sm:py-24">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Start for free. Upgrade to get the capacity that exactly matches your team's needs.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-white/80 p-1 backdrop-blur">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${!annual ? "bg-ink text-white" : "text-ink/70"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${annual ? "bg-ink text-white" : "text-ink/70"}`}
            >
              Annual <span className="text-emerald-600">-20%</span>
            </button>
          </div>
        </div>
      </section>

      <section className="container-x -mt-10 pb-20">
        <div className="grid gap-5 lg:grid-cols-4">
          {plans.map((p) => {
            const isNum = p.price.startsWith("$") && p.price !== "$0";
            const monthly = parseInt(p.price.replace("$", ""), 10);
            const display = isNum && annual ? `$${Math.round(monthly * 0.8)}` : p.price;
            return (
              <div
                key={p.name}
                className={`flex flex-col rounded-3xl border p-6 ${
                  p.highlight
                    ? "border-ink bg-ink text-white shadow-xl"
                    : "border-line bg-white"
                }`}
              >
                <div className="text-lg font-semibold">{p.name}</div>
                <p className={`mt-1 text-sm ${p.highlight ? "text-white/70" : "text-muted"}`}>
                  {p.blurb}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">{display}</span>
                  <span className={`pb-1 text-sm ${p.highlight ? "text-white/70" : "text-muted"}`}>
                    /{annual && isNum ? "mo" : p.per}
                  </span>
                </div>
                <Link
                  to="/build"
                  className={`mt-5 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    p.highlight
                      ? "bg-white text-ink hover:bg-white/90"
                      : "bg-ink text-white hover:bg-black/80"
                  }`}
                >
                  {p.cta}
                </Link>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm">
                      <Check />
                      <span className={p.highlight ? "text-white/90" : "text-ink/80"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream">
        <div className="container-x py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mx-auto mt-10 max-w-2xl divide-y divide-line rounded-2xl border border-line bg-white">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium">{f.q}</span>
                  <span className="text-2xl text-muted">{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <p className="px-6 pb-5 text-sm text-muted">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
