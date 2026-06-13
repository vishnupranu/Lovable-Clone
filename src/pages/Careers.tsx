const values = [
  { title: "Ship fast", desc: "We move quickly and learn from real users every single day." },
  { title: "Craft matters", desc: "We sweat the details because great products are felt, not described." },
  { title: "Own the outcome", desc: "Everyone is a builder. Take initiative and see things through." },
  { title: "Default to trust", desc: "Low ego, high candor. We assume the best in each other." },
];

const roles = [
  { title: "Senior Frontend Engineer", team: "Engineering", location: "Remote / Stockholm" },
  { title: "AI Research Engineer", team: "Engineering", location: "Remote" },
  { title: "Product Designer", team: "Design", location: "Remote / Stockholm" },
  { title: "Developer Advocate", team: "Community", location: "Remote" },
  { title: "Enterprise Account Executive", team: "Sales", location: "New York" },
  { title: "Technical Support Engineer", team: "Support", location: "Remote" },
];

export default function Careers() {
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Build the future of software
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            We're a small, fast team on a mission to let anyone build software. Come join us.
          </p>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="text-3xl font-bold tracking-tight">How we work</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl border border-line bg-cream p-6">
              <h3 className="text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <h2 className="text-3xl font-bold tracking-tight">Open roles</h2>
        <div className="mt-8 divide-y divide-line rounded-3xl border border-line bg-white">
          {roles.map((r) => (
            <div key={r.title} className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-semibold">{r.title}</div>
                <div className="text-sm text-muted">{r.team} · {r.location}</div>
              </div>
              <button className="btn-ghost w-fit">Apply</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
