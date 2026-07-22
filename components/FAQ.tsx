"use client";

import { useState } from "react";
import { FAQItem } from "@/lib/types";

function FAQEntry({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border-b"
      style={{ borderColor: "var(--color-border)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left"
      >
        <span
          className="text-lg font-semibold pr-8"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
        >
          {item.question}
        </span>
        <svg
          className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
          style={{
            color: "var(--color-primary)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "300px" : "0px" }}
      >
        <p className="pb-6 leading-relaxed" style={{ color: "var(--color-text-light)" }}>
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="py-20 px-6" style={{ background: "var(--color-background)" }}>
      <div className="max-w-3xl mx-auto">
        <p
          className="text-sm font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: "var(--color-secondary)" }}
        >
          Common Questions
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-12"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
        >
          Frequently Asked Questions
        </h2>

        <div>
          {items.map((item, i) => (
            <FAQEntry key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
