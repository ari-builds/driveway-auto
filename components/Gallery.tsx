import { GalleryImage } from "@/lib/types";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  return (
    <section className="py-20 px-6" style={{ background: "var(--color-background)" }}>
      <div className="max-w-6xl mx-auto">
        <p
          className="text-sm font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-secondary)" }}
        >
          Our Work
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-12"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
        >
          Quality You Can See
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.slice(0, 6).map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group ${
                i === 0 ? "md:row-span-2 md:col-span-1" : ""
              } ${i === 3 ? "md:col-span-2" : ""}`}
              style={{ borderRadius: "var(--radius)" }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
