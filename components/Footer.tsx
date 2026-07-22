import { Business } from "@/lib/types";

export default function Footer({ business }: { business: Business }) {
  return (
    <footer
      className="py-12 px-6"
      style={{ background: "var(--color-text)", color: "var(--color-text-inverse)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>
              {business.name}
            </h3>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
              Mobile Auto Maintenance &bull; {business.city}, {business.state}
            </p>
          </div>
          <div className="text-center md:text-right">
            <a
              href={`tel:${business.phone.replace(/\D/g, "")}`}
              className="text-lg font-semibold"
              style={{ color: "var(--color-secondary)" }}
            >
              {business.phone}
            </a>
            <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>
              {business.email}
            </p>
          </div>
        </div>
        <div
          className="mt-8 pt-8 text-center text-sm"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
