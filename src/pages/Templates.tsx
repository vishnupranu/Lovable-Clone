import { useState } from "react";
import { Link } from "react-router-dom";
import { templates, templateCategories } from "../data/templates";

export default function Templates() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? templates : templates.filter((t) => t.category === active);

  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Templates</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Start your next project with a beautiful, production-ready template.
          </p>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="flex flex-wrap justify-center gap-2">
          {templateCategories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active === c
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-ink/70 hover:bg-cream"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((t) => (
            <Link
              key={t.title}
              to={`/build?prompt=${encodeURIComponent("a " + t.title.toLowerCase())}`}
              className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-lg"
            >
              <div className={`aspect-[4/3] bg-gradient-to-br ${t.gradient}`} />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{t.title}</span>
                  <span className="rounded-full bg-cream px-2 py-0.5 text-[10px] font-medium text-muted">
                    {t.category}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-muted">{t.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
