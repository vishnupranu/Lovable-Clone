import { Link } from "react-router-dom";

const features = [
  {
    title: "Build prototypes and internal tools fast",
    desc: "Turn ideas into clickable prototypes and working tools in minutes. Ship them as production-ready apps that fit your internal workflows.",
  },
  {
    title: "Build together without bottlenecks",
    desc: "Product teams create prototypes and working software while engineers maintain standards and review on GitHub.",
  },
  {
    title: "Ship real tools fast",
    desc: "Our batteries-included platform provides auth, email, connectors, and hosting so you can go from prototype to production in days.",
  },
  {
    title: "Plays well with your stack",
    desc: "Integrate your favorite tools and connect context from Linear, Atlassian, Notion, n8n, Miro and more. Your code is always yours.",
  },
  {
    title: "Govern at enterprise standards",
    desc: "SOC 2 / ISO 27001 certified with SSO/SAML, role-based access, audit logs, and workspace-level brand consistency built in.",
  },
];

const quotes = [
  {
    text: "Our innovation team found in Lovable a partner in our pursuit of imaginative solutions. We can test bold new concepts with a single prompt—work that once required tremendous resources and time.",
    name: "Sungae Park",
    role: "VP Design, Digital Transformation & Innovation",
  },
  {
    text: "I used to bring an idea to a meeting. Now I bring a Lovable prototype.",
    name: "Sebastian Siemiatkowski",
    role: "CEO",
  },
];

const audiences = [
  { title: "For product managers", points: ["Interactive prototypes that look and feel real", "Connect to real data for credible demos", "GitHub sync so your team keeps building", "Connect Notion, Linear, Jira"] },
  { title: "For designers", points: ["Design mode for creative control", "AI image generation", "Consistent workspace themes", "Production-ready code, not screenshots"] },
  { title: "For engineering", points: ["Real code (React + Supabase)", "Clearer requirements via visual prototypes", "GitHub sync to pull, review, and build"] },
  { title: "For marketers", points: ["Launch landing pages in minutes", "A/B test ideas fast", "On-brand with workspace themes", "Connect analytics & CRMs"] },
];

export default function Enterprise() {
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-24 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-ink/60">
            Lovable for enterprises
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Ship faster
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Prototype faster, validate early, and ship internal tools and production apps without
            waiting on engineering.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/build" className="btn-dark px-6 py-3 text-base">Book a demo</Link>
            <Link to="/pricing" className="btn-ghost px-6 py-3 text-base">View pricing</Link>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`rounded-3xl border border-line p-8 ${i === 0 ? "lg:col-span-2 bg-cream" : "bg-white"}`}
            >
              <h3 className="text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 max-w-2xl text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="container-x py-20">
          <h2 className="text-3xl font-bold tracking-tight">Join the next wave of change makers</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.name} className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                <blockquote className="text-lg leading-relaxed text-white/90">"{q.text}"</blockquote>
                <figcaption className="mt-6">
                  <div className="font-semibold">{q.name}</div>
                  <div className="text-sm text-white/60">{q.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="text-3xl font-bold tracking-tight">Make your team unstoppable</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-3xl border border-line bg-cream p-8">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <ul className="mt-4 space-y-2">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-ink/80">
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full gradient-blob" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
