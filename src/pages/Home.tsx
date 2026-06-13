import { Link } from "react-router-dom";
import PromptBox from "../components/PromptBox";
import LogoMarquee from "../components/LogoMarquee";
import { templates } from "../data/templates";

const steps = [
  {
    title: "Start with an idea",
    desc: "Describe the app or website you want to create or drop in screenshots and docs.",
  },
  {
    title: "Watch it come to life",
    desc: "See your vision transform into a working prototype in real-time as AI builds it for you.",
  },
  {
    title: "Refine and ship",
    desc: "Iterate on your creation with simple feedback and deploy it to the world with one click.",
  },
];

const stats = [
  { value: "30M+", label: "projects built on Lovable" },
  { value: "200K+", label: "projects built per day on Lovable" },
  { value: "10M", label: "visits per day to Lovable-built apps" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative">
        <div className="container-x flex flex-col items-center pb-28 pt-20 text-center sm:pt-28">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Build something Lovable
          </h1>
          <p className="mt-4 max-w-xl text-base text-ink/70 sm:text-lg">
            Create apps and websites by chatting with AI
          </p>
          <div className="mt-10 w-full">
            <PromptBox />
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="border-b border-line">
        <div className="container-x py-10">
          <p className="mb-2 text-center text-sm font-medium text-muted">
            Teams from top companies build with Lovable
          </p>
          <LogoMarquee />
        </div>
      </section>

      {/* Meet Lovable */}
      <section className="container-x py-20 sm:py-28">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Meet Lovable</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="rounded-3xl border border-line bg-cream p-7 transition hover:shadow-lg"
            >
              <div className="mb-6 flex h-40 items-center justify-center rounded-2xl bg-white">
                <div className="h-20 w-32 rounded-full gradient-blob blur-[2px]" />
              </div>
              <div className="text-sm font-semibold text-muted">0{i + 1}</div>
              <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section className="bg-cream">
        <div className="container-x py-20 sm:py-28">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Discover templates</h2>
              <p className="mt-2 text-muted">Start your next project with a template</p>
            </div>
            <Link to="/templates" className="btn-ghost hidden sm:inline-flex">
              View all
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {templates.slice(0, 8).map((t) => (
              <Link
                key={t.title}
                to="/templates"
                className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-lg"
              >
                <div className={`aspect-[4/3] bg-gradient-to-br ${t.gradient}`} />
                <div className="p-4">
                  <div className="text-sm font-semibold">{t.title}</div>
                  <div className="text-xs text-muted">{t.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x py-20 sm:py-28 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Lovable in numbers</h2>
        <p className="mt-2 text-muted">Millions of builders are already turning ideas into reality</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-5xl font-extrabold tracking-tight text-gradient">{s.value}</div>
              <div className="mt-2 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient">
        <div className="container-x flex flex-col items-center py-24 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Ready to build?
          </h2>
          <p className="mt-3 max-w-md text-ink/70">
            Turn your idea into a real app in minutes. No setup required.
          </p>
          <Link to="/build" className="btn-dark mt-8 px-7 py-3 text-base">
            Get started for free
          </Link>
        </div>
      </section>
    </>
  );
}
