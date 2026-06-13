import { Link } from "react-router-dom";
import Logo from "./Logo";

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Careers", to: "/careers" },
      { label: "Press & media", to: "/brand" },
      { label: "Enterprise", to: "/enterprise" },
      { label: "Security", to: "/security" },
      { label: "Trust center", to: "/security" },
      { label: "Partnerships", to: "/community" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Pricing", to: "/pricing" },
      { label: "Student discount", to: "/pricing" },
      { label: "Founders", to: "/solutions/founders" },
      { label: "Product Managers", to: "/solutions/product-managers" },
      { label: "Designers", to: "/solutions/designers" },
      { label: "Marketers", to: "/solutions/marketers" },
      { label: "Internal Tools", to: "/solutions/tools" },
      { label: "Changelog", to: "/blog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Learn", to: "/guides" },
      { label: "Templates", to: "/templates" },
      { label: "Guides", to: "/guides" },
      { label: "Videos", to: "/blog" },
      { label: "Blog", to: "/blog" },
      { label: "Support", to: "/support" },
      { label: "Reviews", to: "/community" },
      { label: "Sitemap", to: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", to: "/" },
      { label: "Cookie settings", to: "/" },
      { label: "General terms", to: "/" },
      { label: "DMCA copyright policy", to: "/" },
      { label: "Report abuse", to: "/" },
      { label: "DPA", to: "/" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Become a partner", to: "/community" },
      { label: "Hire a Lovable expert", to: "/community" },
      { label: "Affiliates", to: "/community" },
      { label: "Discord", to: "/community" },
      { label: "Reddit", to: "/community" },
      { label: "X / Twitter", to: "/community" },
      { label: "YouTube", to: "/community" },
      { label: "LinkedIn", to: "/community" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="container-x py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[220px] text-sm text-muted">
              Build apps and websites by chatting with AI.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-ink/70 transition hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Lovable clone. Built as a demo.</span>
          <span className="rounded-full border border-line bg-white px-3 py-1 text-xs">EN</span>
        </div>
      </div>
    </footer>
  );
}
