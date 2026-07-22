import { Service } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  siren: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M5.07 19H18.93c1.1 0 1.99-.89 1.99-1.99v0c0-1.1-.89-1.99-1.99-1.99H5.07c-1.1 0-1.99.89-1.99 1.99v0c0 1.1.89 1.99 1.99 1.99zM12 2a3 3 0 00-3 3v0a3 3 0 006 0v0a3 3 0 00-3-3z" />
    </svg>
  ),
  droplet: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21c-4.97 0-9-4.03-9-9 0-4.42 4.03-8.96 7.5-11.5C12.5 5.96 21 10 21 12c0 4.97-4.03 9-9 9z" />
    </svg>
  ),
  zap: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  battery: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V9a2 2 0 012-2zm10 4h4" />
    </svg>
  ),
  wind: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
    </svg>
  ),
  light: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  clipboard: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
};

export default function Services({ services }: { services: Service[] }) {
  return (
    <section className="py-20 px-6" style={{ background: "var(--color-surface)" }}>
      <div className="max-w-6xl mx-auto">
        <p
          className="text-sm font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-secondary)" }}
        >
          What We Do
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
        >
          Mobile Auto Maintenance
        </h2>
        <p className="text-lg mb-12 max-w-2xl" style={{ color: "var(--color-text-light)" }}>
          Basic preventative maintenance — completely legal without a 310S license. We bring the tools, parts, and expertise to your driveway.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="p-8 rounded-xl transition-all hover:-translate-y-1"
              style={{
                background: "var(--color-background)",
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div
                className="w-14 h-14 rounded-lg flex items-center justify-center mb-5"
                style={{ background: "var(--color-accent)", color: "var(--color-secondary)" }}
              >
                {icons[service.icon] || icons.wrench}
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
              >
                {service.name}
              </h3>
              <p className="leading-relaxed" style={{ color: "var(--color-text-light)" }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
