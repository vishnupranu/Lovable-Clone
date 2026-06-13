const posts = [
  {
    title: "Introducing Lovable Cloud + AI",
    excerpt: "A batteries-included backend so you can ship full-stack apps without leaving the chat.",
    tag: "Product",
    date: "Jun 10, 2026",
    gradient: "from-violet-400 to-fuchsia-500",
  },
  {
    title: "How teams ship internal tools 10x faster",
    excerpt: "Lessons from product teams replacing spreadsheets with real apps in an afternoon.",
    tag: "Customers",
    date: "Jun 2, 2026",
    gradient: "from-sky-400 to-emerald-400",
  },
  {
    title: "Design mode: pixel-level control, in chat",
    excerpt: "Tweak layouts, themes, and components visually while keeping production-ready code.",
    tag: "Product",
    date: "May 24, 2026",
    gradient: "from-amber-300 to-rose-400",
  },
  {
    title: "Prompt engineering for app builders",
    excerpt: "Practical patterns to get exactly the app you want on the first try.",
    tag: "Guides",
    date: "May 15, 2026",
    gradient: "from-cyan-400 to-indigo-500",
  },
  {
    title: "Security at scale: SOC 2 and beyond",
    excerpt: "How we think about trust, compliance, and keeping your data safe.",
    tag: "Engineering",
    date: "May 3, 2026",
    gradient: "from-pink-400 to-orange-400",
  },
  {
    title: "From idea to launch in a weekend",
    excerpt: "A founder's story of going from a prompt to paying customers.",
    tag: "Customers",
    date: "Apr 28, 2026",
    gradient: "from-slate-500 to-neutral-800",
  },
];

export default function Blog() {
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Blog</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Product news, customer stories, and guides for building with AI.
          </p>
        </div>
      </section>

      <section className="container-x py-16">
        <article className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-2">
          <div className={`min-h-[260px] bg-gradient-to-br ${featured.gradient}`} />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">
              {featured.tag} · {featured.date}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{featured.title}</h2>
            <p className="mt-3 text-muted">{featured.excerpt}</p>
            <button className="btn-dark mt-6 w-fit">Read article</button>
          </div>
        </article>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-lg"
            >
              <div className={`aspect-video bg-gradient-to-br ${p.gradient}`} />
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {p.tag} · {p.date}
                </span>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
