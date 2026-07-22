import { HeroContent, Business } from "@/lib/types";

export default function Hero({ hero, business }: { hero: HeroContent; business: Business }) {
  return (
    <section
      className="relative min-h-[85vh] flex items-center"
      style={{ background: "var(--color-primary)" }}
    >
      <div className="absolute inset-0">
        <img
          src={hero.photo}
          alt={business.name}
          className="w-full h-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(26,26,46,0.6) 0%, rgba(243,156,18,0.15) 25%, rgba(0,0,0,0.5) 50%, rgba(26,26,46,0.7) 75%, rgba(0,0,0,0.45) 100%)`,
            backgroundSize: "400% 400%",
            animation: "kenburns 15s ease-in-out infinite",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{ background: "rgba(243, 156, 18, 0.15)", border: "1px solid rgba(243, 156, 18, 0.3)" }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--color-secondary)" }} />
          <span className="text-sm font-medium" style={{ color: "var(--color-secondary)" }}>
            24/7 Emergency Service &bull; {business.city} & GTA
          </span>
        </div>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] max-w-3xl mb-6"
          style={{ color: "var(--color-text-inverse)", fontFamily: "var(--font-display)" }}
        >
          {hero.headline}
        </h1>
        <p
          className="text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.8)" }}
        >
          {hero.subheadline}
        </p>
        <a
          href={`tel:${business.phone.replace(/\D/g, "")}`}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-lg text-lg font-bold transition-all hover:scale-105 hover:shadow-lg"
          style={{
            background: "var(--color-secondary)",
            color: "var(--color-text)",
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {hero.cta}
        </a>
      </div>
    </section>
  );
}
