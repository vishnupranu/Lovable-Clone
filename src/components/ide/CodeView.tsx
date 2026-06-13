import { useState } from "react";

const files: Record<string, string> = {
  "src/App.tsx": `import Hero from "./components/Hero";
import Features from "./components/Features";
import CTA from "./components/CTA";

export default function App() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Features />
      <CTA />
    </main>
  );
}`,
  "src/components/Hero.tsx": `export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-violet-50 to-white py-20 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Build something great
      </h1>
      <p className="mt-4 text-slate-600">
        The fastest way to ship your idea.
      </p>
      <button className="mt-8 rounded-full bg-slate-900 px-6 py-3 text-white">
        Get started
      </button>
    </section>
  );
}`,
  "src/components/Features.tsx": `const items = ["Fast", "Flexible", "Secure"];

export default function Features() {
  return (
    <section className="grid gap-6 px-6 py-16 sm:grid-cols-3">
      {items.map((f) => (
        <div key={f} className="rounded-2xl border p-6">
          <h3 className="font-semibold">{f}</h3>
        </div>
      ))}
    </section>
  );
}`,
  "src/index.css": `@tailwind base;
@tailwind components;
@tailwind utilities;`,
  "package.json": `{
  "name": "generated-app",
  "private": true,
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  }
}`,
};

const tree = Object.keys(files);

export default function CodeView() {
  const [active, setActive] = useState(tree[0]);
  return (
    <div className="flex h-full w-full bg-[#0d1117] text-slate-200">
      {/* file tree */}
      <div className="w-56 shrink-0 overflow-y-auto border-r border-white/10 p-2 text-sm">
        <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Files
        </div>
        {tree.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`block w-full truncate rounded-md px-2 py-1.5 text-left transition ${
              active === f ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5"
            }`}
          >
            {f.replace("src/", "")}
          </button>
        ))}
      </div>
      {/* code */}
      <div className="flex-1 overflow-auto">
        <div className="border-b border-white/10 px-4 py-2 text-xs text-slate-400">{active}</div>
        <pre className="overflow-auto p-4 text-[13px] leading-relaxed">
          <code>{files[active]}</code>
        </pre>
      </div>
    </div>
  );
}
