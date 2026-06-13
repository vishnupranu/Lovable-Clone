const certs = ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA", "HIPAA ready", "DPA"];

const pillars = [
  {
    title: "Data encryption",
    desc: "All data is encrypted in transit (TLS 1.2+) and at rest (AES-256). Secrets are stored in a dedicated vault.",
  },
  {
    title: "Access controls",
    desc: "SSO/SAML, SCIM provisioning, and granular role-based access keep the right people in the right place.",
  },
  {
    title: "Audit logging",
    desc: "Track every action across your workspace with exportable, tamper-evident audit logs.",
  },
  {
    title: "Infrastructure",
    desc: "Hosted on hardened cloud infrastructure with isolated environments and continuous monitoring.",
  },
  {
    title: "Responsible disclosure",
    desc: "A public bug bounty and a clear path to report security concerns to our team.",
  },
  {
    title: "You own your code",
    desc: "Export to GitHub and deploy anywhere. Your IP stays yours, always.",
  },
];

export default function Security() {
  return (
    <>
      <section className="hero-gradient">
        <div className="container-x py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Security at Lovable
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Enterprise-grade security and compliance built into everything we ship.
          </p>
        </div>
      </section>

      <section className="container-x py-16">
        <p className="text-center text-sm font-medium text-muted">
          Certifications & compliance
        </p>
        <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-3">
          {certs.map((c) => (
            <span
              key={c}
              className="rounded-full border border-line bg-cream px-5 py-2 text-sm font-semibold text-ink/80"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-3xl border border-line bg-white p-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl gradient-blob text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
