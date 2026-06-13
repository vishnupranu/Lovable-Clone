import { Link } from "react-router-dom";

export function Guides() {
  const guides = [
    "Getting started with Lovable",
    "Connecting a database",
    "Adding authentication",
    "Deploying to a custom domain",
    "Working with GitHub sync",
    "Design mode basics",
  ];
  return (
    <SimpleShell title="Guides" subtitle="Step-by-step tutorials to help you build anything.">
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((g, i) => (
          <div key={g} className="rounded-2xl border border-line bg-white p-6">
            <div className="text-xs font-semibold text-muted">Guide 0{i + 1}</div>
            <div className="mt-1 text-lg font-semibold">{g}</div>
            <Link to="/build" className="mt-3 inline-block text-sm font-medium text-gradient">
              Read guide →
            </Link>
          </div>
        ))}
      </div>
    </SimpleShell>
  );
}

export function Support() {
  return (
    <SimpleShell title="Support" subtitle="We're here to help you build.">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { t: "Documentation", d: "Browse guides and references." },
          { t: "Community", d: "Ask questions in Discord." },
          { t: "Contact us", d: "Reach the team directly." },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-line bg-white p-6">
            <div className="text-lg font-semibold">{c.t}</div>
            <p className="mt-1 text-sm text-muted">{c.d}</p>
          </div>
        ))}
      </div>
    </SimpleShell>
  );
}

export function Brand() {
  return (
    <SimpleShell title="Press & media" subtitle="Logos, assets, and brand guidelines.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Wordmark", "Logomark", "Color palette", "Typography", "Screenshots", "Press kit"].map(
          (b) => (
            <div key={b} className="rounded-2xl border border-line bg-white p-6">
              <div className="mb-4 h-24 rounded-xl gradient-blob" />
              <div className="font-semibold">{b}</div>
            </div>
          )
        )}
      </div>
    </SimpleShell>
  );
}

function SimpleShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">{subtitle}</p>
        </div>
      </section>
      <section className="container-x py-16">{children}</section>
    </>
  );
}
