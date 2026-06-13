export type Template = {
  title: string;
  category: string;
  desc: string;
  gradient: string;
};

export const templates: Template[] = [
  { title: "Personal portfolio", category: "Portfolio", desc: "Personal work showcase", gradient: "from-indigo-400 via-purple-400 to-pink-400" },
  { title: "Lovable slides", category: "SaaS", desc: "Code-powered presentation builder", gradient: "from-amber-300 via-orange-400 to-rose-400" },
  { title: "Architect portfolio", category: "Portfolio", desc: "Firm website & showcase", gradient: "from-slate-500 via-slate-700 to-neutral-900" },
  { title: "Fashion blog", category: "Blog", desc: "Minimal, playful design", gradient: "from-pink-300 via-rose-300 to-fuchsia-400" },
  { title: "Event platform", category: "Events", desc: "Find, register, create events", gradient: "from-sky-400 via-blue-500 to-indigo-500" },
  { title: "Personal blog", category: "Blog", desc: "Muted, intimate design", gradient: "from-emerald-300 via-teal-400 to-cyan-500" },
  { title: "Lifestyle blog", category: "Blog", desc: "Sophisticated blog design", gradient: "from-stone-300 via-amber-200 to-orange-300" },
  { title: "Ecommerce store", category: "Ecommerce", desc: "Premium design for webstore", gradient: "from-violet-500 via-purple-500 to-indigo-600" },
  { title: "SaaS dashboard", category: "Apps", desc: "Analytics & metrics UI", gradient: "from-cyan-400 via-sky-500 to-blue-600" },
  { title: "Crypto wallet", category: "Apps", desc: "Track and trade assets", gradient: "from-fuchsia-500 via-pink-500 to-rose-500" },
  { title: "Recipe finder", category: "Apps", desc: "Search & save recipes", gradient: "from-lime-300 via-green-400 to-emerald-500" },
  { title: "Landing page", category: "Websites", desc: "Conversion-focused page", gradient: "from-orange-300 via-rose-400 to-purple-500" },
];

export const templateCategories = [
  "All",
  "Websites",
  "Apps",
  "Portfolio",
  "Blog",
  "Ecommerce",
  "SaaS",
  "Events",
];
