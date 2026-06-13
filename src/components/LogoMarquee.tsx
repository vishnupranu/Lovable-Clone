const companies = [
  "Klarna",
  "HubSpot",
  "Photoroom",
  "Hostinger",
  "Instacart",
  "Zillow",
  "Revolut",
  "Glow",
  "Cloud",
  "Northwind",
];

export default function LogoMarquee() {
  const list = [...companies, ...companies];
  return (
    <div className="relative overflow-hidden py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-14">
        {list.map((c, i) => (
          <span
            key={`${c}-${i}`}
            className="whitespace-nowrap text-xl font-semibold tracking-tight text-ink/40"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
