import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const solutions = [
  { label: "Founders", to: "/solutions/founders", desc: "Go from idea to launch" },
  { label: "Product Managers", to: "/solutions/product-managers", desc: "Prototype in minutes" },
  { label: "Designers", to: "/solutions/designers", desc: "Design that ships as code" },
  { label: "Marketers", to: "/solutions/marketers", desc: "Landing pages, fast" },
  { label: "Sales", to: "/solutions/sales", desc: "Custom demos & tools" },
  { label: "Internal Tools", to: "/solutions/tools", desc: "Replace spreadsheets" },
];

const resources = [
  { label: "Templates", to: "/templates", desc: "Start from a template" },
  { label: "Blog", to: "/blog", desc: "News & guides" },
  { label: "Guides", to: "/guides", desc: "Learn to build" },
  { label: "Community", to: "/community", desc: "Join the builders" },
  { label: "Careers", to: "/careers", desc: "Work with us" },
  { label: "Support", to: "/support", desc: "Get help" },
];

function Dropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; to: string; desc: string }[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        className="nav-link flex items-center gap-1"
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={`transition ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 pt-3">
          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-2 shadow-xl">
            {items.map((it) => (
              <Link
                key={it.to}
                to={it.to}
                className="rounded-xl p-3 transition hover:bg-cream"
              >
                <div className="text-sm font-semibold text-ink">{it.label}</div>
                <div className="text-xs text-muted">{it.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="container-x flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex">
            <Dropdown label="Solutions" items={solutions} />
            <Dropdown label="Resources" items={resources} />
            <Link to="/community" className="nav-link">Community</Link>
            <Link to="/enterprise" className="nav-link">Enterprise</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/security" className="nav-link">Security</Link>
          </nav>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/login" className="btn-ghost">Log in</Link>
          <Link to="/login" className="btn-dark">Get started</Link>
        </div>
        <button
          type="button"
          className="lg:hidden"
          aria-label="Menu"
          onClick={() => setMobile((m) => !m)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {mobile && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {[
              { label: "Community", to: "/community" },
              { label: "Enterprise", to: "/enterprise" },
              { label: "Pricing", to: "/pricing" },
              { label: "Security", to: "/security" },
              { label: "Templates", to: "/templates" },
              { label: "Blog", to: "/blog" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-cream"
                onClick={() => setMobile(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link to="/login" className="btn-ghost flex-1" onClick={() => setMobile(false)}>Log in</Link>
              <Link to="/login" className="btn-dark flex-1" onClick={() => setMobile(false)}>Get started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
