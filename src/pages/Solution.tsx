import { Link, useParams } from "react-router-dom";

type Solution = {
  title: string;
  tagline: string;
  intro: string;
  points: { title: string; desc: string }[];
};

const data: Record<string, Solution> = {
  founders: {
    title: "Lovable for Founders",
    tagline: "From idea to launch, fast",
    intro: "Build your MVP, validate with real users, and iterate without hiring a dev team.",
    points: [
      { title: "Ship an MVP in a day", desc: "Describe your product and get a working app you can put in front of users immediately." },
      { title: "Own your code", desc: "Export to GitHub and bring on engineers whenever you're ready to scale." },
      { title: "Built-in backend", desc: "Auth, database, and hosting included so you can focus on the product." },
    ],
  },
  "product-managers": {
    title: "Lovable for Product Managers",
    tagline: "Prototype in minutes, not weeks",
    intro: "Turn ideas into interactive prototypes that look and feel real, backed by real data.",
    points: [
      { title: "Credible demos", desc: "Connect to real data so stakeholders experience the actual flow." },
      { title: "Surface edge cases early", desc: "Visual prototypes make requirements clearer for engineering." },
      { title: "Connect your tools", desc: "Pull context from Notion, Linear, and Jira." },
    ],
  },
  designers: {
    title: "Lovable for Designers",
    tagline: "Design that ships as code",
    intro: "Creative control over layouts, styles, and themes — output is production-ready code.",
    points: [
      { title: "Design mode", desc: "Tweak layouts and themes visually, in the chat." },
      { title: "AI image generation", desc: "Explore concepts and directions quickly." },
      { title: "Consistent systems", desc: "Workspace themes keep every project on-brand." },
    ],
  },
  marketers: {
    title: "Lovable for Marketers",
    tagline: "Landing pages, fast",
    intro: "Launch campaigns and landing pages in minutes and iterate on what converts.",
    points: [
      { title: "Launch in minutes", desc: "Go from brief to live page without waiting on dev." },
      { title: "A/B test ideas", desc: "Spin up variations quickly and measure." },
      { title: "On-brand by default", desc: "Workspace themes keep everything consistent." },
    ],
  },
  sales: {
    title: "Lovable for Sales",
    tagline: "Custom demos & tools",
    intro: "Build tailored demos and internal sales tools that close deals faster.",
    points: [
      { title: "Tailored demos", desc: "Show prospects exactly what they'll get." },
      { title: "Internal tools", desc: "Automate quoting, onboarding, and reporting." },
      { title: "CRM connectors", desc: "Plug into the systems your team already uses." },
    ],
  },
  tools: {
    title: "Lovable for Internal Tools",
    tagline: "Replace spreadsheets with real apps",
    intro: "Build the dashboards, admin panels, and workflows your team needs in an afternoon.",
    points: [
      { title: "Batteries included", desc: "Auth, database, and hosting out of the box." },
      { title: "Connect your data", desc: "Integrate the tools and APIs you already rely on." },
      { title: "Governed & secure", desc: "Role-based access and audit logs built in." },
    ],
  },
};

export default function Solution() {
  const { slug = "founders" } = useParams();
  const s = data[slug] ?? data.founders;

  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-24 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-ink/60">
            {s.tagline}
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {s.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">{s.intro}</p>
          <Link to="/build" className="btn-dark mt-8 px-6 py-3 text-base">Start building</Link>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {s.points.map((p) => (
            <div key={p.title} className="rounded-3xl border border-line bg-white p-8">
              <div className="mb-4 h-10 w-10 rounded-xl gradient-blob" />
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
