import { Review } from "@/lib/types";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className="w-5 h-5"
          fill={s <= rating ? "var(--color-secondary)" : "rgba(255,255,255,0.2)"}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <section className="py-20 px-6" style={{ background: "var(--color-primary)" }}>
      <div className="max-w-6xl mx-auto">
        <p
          className="text-sm font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-secondary)" }}
        >
          What People Say
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-12"
          style={{ color: "var(--color-text-inverse)", fontFamily: "var(--font-display)" }}
        >
          Real Reviews from Real Customers
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="p-8 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: "var(--radius)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Stars rating={review.rating} />
              <p
                className="leading-relaxed mb-6 italic"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold" style={{ color: "var(--color-text-inverse)" }}>
                  {review.author}
                </span>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(243, 156, 18, 0.15)",
                    color: "var(--color-secondary)",
                  }}
                >
                  {review.source}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
