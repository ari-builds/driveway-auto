"use client";

import { useState } from "react";
import { Business, ContactContent } from "@/lib/types";

export default function Contact({
  business,
  contact,
}: {
  business: Business;
  contact: ContactContent;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-20 px-6" style={{ background: "var(--color-surface)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <p
              className="text-sm font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "var(--color-secondary)" }}
            >
              Contact Us
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
            >
              {contact.headline}
            </h2>
            <p className="text-lg mb-10" style={{ color: "var(--color-text-light)" }}>
              {contact.subheadline}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-accent)", color: "var(--color-secondary)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: "var(--color-text)" }}>Phone</h4>
                  <a
                    href={`tel:${business.phone.replace(/\D/g, "")}`}
                    className="text-lg"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {business.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-accent)", color: "var(--color-secondary)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: "var(--color-text)" }}>Service Area</h4>
                  <p style={{ color: "var(--color-text-light)" }}>{business.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-accent)", color: "var(--color-secondary)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: "var(--color-text)" }}>Hours</h4>
                  <div style={{ color: "var(--color-text-light)" }}>
                    <p>Mon-Fri: {business.hours.weekdays}</p>
                    <p>Saturday: {business.hours.saturday}</p>
                    <p>Sunday: {business.hours.sunday}</p>
                    {"emergency" in business.hours && (
                      <p className="mt-2 font-semibold" style={{ color: "var(--color-secondary)" }}>
                        Emergency: {business.hours.emergency}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-accent)", color: "var(--color-secondary)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: "var(--color-text)" }}>Fully Insured</h4>
                  <p style={{ color: "var(--color-text-light)" }}>{business.license}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-xl"
                style={{
                  background: "var(--color-background)",
                  border: "2px solid var(--color-success)",
                  borderRadius: "var(--radius)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "var(--color-accent)", color: "var(--color-success)" }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
                >
                  Request Received!
                </h3>
                <p style={{ color: "var(--color-text-light)" }}>
                  We&apos;ll text you within 30 minutes with a quote and available times.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="p-10 rounded-xl"
                style={{
                  background: "var(--color-background)",
                  borderRadius: "var(--radius)",
                  boxShadow: "var(--shadow)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ color: "var(--color-text)", fontFamily: "var(--font-display)" }}
                >
                  Get a Quick Quote
                </h3>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg"
                        style={{
                          border: "1px solid var(--color-border)",
                          borderRadius: "var(--radius)",
                          background: "var(--color-surface)",
                          color: "var(--color-text)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-lg"
                        style={{
                          border: "1px solid var(--color-border)",
                          borderRadius: "var(--radius)",
                          background: "var(--color-surface)",
                          color: "var(--color-text)",
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        background: "var(--color-surface)",
                        color: "var(--color-text)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                      Vehicle (Year, Make, Model)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2019 Honda Civic"
                      className="w-full px-4 py-3 rounded-lg"
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        background: "var(--color-surface)",
                        color: "var(--color-text)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                      Service Needed
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        background: "var(--color-surface)",
                        color: "var(--color-text)",
                      }}
                    >
                      <option value="">Select a service...</option>
                      <option value="oil-change">Oil Change</option>
                      <option value="alternator">Alternator Replacement</option>
                      <option value="battery">Battery Testing / Replacement</option>
                      <option value="filters">Filter Change (Air, Cabin, Oil)</option>
                      <option value="wipers">Wiper Blades</option>
                      <option value="bulbs">Bulb Replacement</option>
                      <option value="inspection">Multi-Point Inspection</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                      Additional Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any symptoms, preferred times, or special requests..."
                      className="w-full px-4 py-3 rounded-lg resize-none"
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        background: "var(--color-surface)",
                        color: "var(--color-text)",
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg text-lg font-semibold transition-all hover:opacity-90"
                    style={{
                      background: "var(--color-secondary)",
                      color: "var(--color-text)",
                      borderRadius: "var(--radius)",
                    }}
                  >
                    Request Quote
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
