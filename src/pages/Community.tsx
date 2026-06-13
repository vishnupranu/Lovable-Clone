import { Link } from "react-router-dom";

const channels = [
  { name: "Discord", desc: "250k+ builders chatting daily", members: "250k members" },
  { name: "Reddit", desc: "r/lovable discussions & showcases", members: "60k members" },
  { name: "X / Twitter", desc: "Product news and launches", members: "300k followers" },
  { name: "YouTube", desc: "Tutorials and build-alongs", members: "120k subscribers" },
];

const showcase = [
  { title: "TaskFlow", author: "@maria", gradient: "from-violet-400 to-fuchsia-500" },
  { title: "FitTrack", author: "@deepak", gradient: "from-sky-400 to-emerald-400" },
  { title: "InvoiceAI", author: "@lena", gradient: "from-amber-300 to-rose-400" },
  { title: "TravelMate", author: "@kojo", gradient: "from-cyan-400 to-indigo-500" },
  { title: "MoodBoard", author: "@sara", gradient: "from-pink-400 to-orange-400" },
  { title: "DevPortal", author: "@arjun", gradient: "from-slate-500 to-neutral-800" },
];

export default function Community() {
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Join the community
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Millions of builders sharing what they make, helping each other, and shaping the future
            of software.
          </p>
          <Link to="/build" className="btn-dark mt-8 px-6 py-3 text-base">Start building</Link>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <div key={c.name} className="rounded-3xl border border-line bg-white p-6">
              <div className="h-10 w-10 rounded-xl gradient-blob" />
              <h3 className="mt-4 text-lg font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">{c.desc}</p>
              <p className="mt-4 text-xs font-semibold text-ink/60">{c.members}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="container-x py-20">
          <h2 className="text-3xl font-bold tracking-tight">Built by the community</h2>
          <p className="mt-2 text-muted">A few favorites shipped with Lovable.</p>
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
            {showcase.map((s) => (
              <div key={s.title} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className={`aspect-video bg-gradient-to-br ${s.gradient}`} />
                <div className="flex items-center justify-between p-4">
                  <span className="text-sm font-semibold">{s.title}</span>
                  <span className="text-xs text-muted">{s.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
