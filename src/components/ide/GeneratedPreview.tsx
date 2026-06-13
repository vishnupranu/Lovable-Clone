export default function GeneratedPreview({ prompt }: { prompt: string }) {
  const title = toTitle(prompt);
  return (
    <div className="h-full overflow-y-auto bg-white text-slate-900">
      {/* nav */}
      <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-violet-500 to-rose-500" />
          <span className="font-bold">{title}</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-600 sm:flex">
          <span>Features</span>
          <span>Pricing</span>
          <span>About</span>
          <button className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-medium text-white">
            Get started
          </button>
        </nav>
      </header>

      {/* hero */}
      <section className="bg-gradient-to-b from-violet-50 to-white px-6 py-20 text-center">
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          New · Built with AI
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title} made simple
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          The fastest way to {prompt.toLowerCase().replace(/^(a |an |the )/, "")}. Beautiful,
          responsive, and ready to ship.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white">
            Start free
          </button>
          <button className="rounded-full border border-slate-200 px-6 py-3 text-sm font-medium">
            Watch demo
          </button>
        </div>
      </section>

      {/* features */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
          {["Fast", "Flexible", "Secure"].map((f, i) => (
            <div key={f} className="rounded-2xl border border-slate-100 p-6">
              <div
                className={`mb-4 h-10 w-10 rounded-xl bg-gradient-to-br ${
                  ["from-amber-400 to-orange-500", "from-sky-400 to-indigo-500", "from-emerald-400 to-teal-500"][i]
                }`}
              />
              <h3 className="font-semibold">{f}</h3>
              <p className="mt-1 text-sm text-slate-500">
                Everything you need to {f.toLowerCase()}ly deliver a great experience.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="mx-6 mb-12 rounded-3xl bg-slate-900 px-6 py-14 text-center text-white">
        <h2 className="text-2xl font-bold">Ready to get started?</h2>
        <p className="mt-2 text-slate-300">Join thousands already building with {title}.</p>
        <button className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900">
          Get started for free
        </button>
      </section>
    </div>
  );
}

function toTitle(prompt: string) {
  const cleaned = prompt.replace(/^(a |an |the )/i, "").replace(/ for .*/i, "").trim();
  const words = cleaned.split(" ").slice(0, 3);
  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ") || "Your App";
}
