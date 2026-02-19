"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const surfaces = [
  { id: "house", label: "House Exterior", icon: "🏡", rate: [0.15, 0.25] },
  { id: "driveway", label: "Driveway", icon: "🛣️", rate: [0.10, 0.20] },
  { id: "deck", label: "Deck/Patio", icon: "🪵", rate: [0.15, 0.30] },
  { id: "roof", label: "Roof", icon: "🏠", rate: [0.20, 0.40] },
  { id: "fence", label: "Fence", icon: "🪧", rate: [1.00, 2.50] },
  { id: "commercial", label: "Commercial", icon: "🏢", rate: [0.10, 0.30] },
];

export default function QuoteForm() {
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>(["house"]);
  const [sqFt, setSqFt] = useState("2000");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", notes: "" });

  const toggleSurface = (id: string) => {
    setSelectedSurfaces((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const getEstimate = () => {
    const sq = parseInt(sqFt) || 0;
    if (!sq || selectedSurfaces.length === 0) return null;

    let totalLow = 0;
    let totalHigh = 0;
    selectedSurfaces.forEach((sid) => {
      const surface = surfaces.find((s) => s.id === sid);
      if (surface) {
        totalLow += sq * surface.rate[0];
        totalHigh += sq * surface.rate[1];
      }
    });

    return { low: Math.round(totalLow), high: Math.round(totalHigh), sq };
  };

  const estimate = getEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="quote" className="py-20 lg:py-28 bg-green-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 rounded-full bg-green-100 border-2 border-green-400 flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          <h2 className="font-poppins font-bold text-3xl text-gray-900 mb-3">Quote Request Sent!</h2>
          <p className="text-gray-500 font-inter text-lg">
            Thanks {form.name}! We&apos;ll send you a detailed quote within a few hours and can often schedule same-day.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-green-400/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-green-400 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            No Obligation
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-white mb-4">
            Get Your Instant Quote
          </h2>
          <p className="text-gray-400 text-lg font-inter">
            Select your surfaces, enter square footage, and get an instant estimate. 
            We respond with an exact quote within hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Surface selector + calculator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Surface selector */}
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6">
              <h3 className="font-poppins font-semibold text-white text-lg mb-5">
                1. What needs cleaning?
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {surfaces.map((surface) => (
                  <button
                    key={surface.id}
                    type="button"
                    onClick={() => toggleSurface(surface.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 text-sm font-inter ${
                      selectedSurfaces.includes(surface.id)
                        ? "border-green-500 bg-green-500/15 text-white"
                        : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span className="text-2xl">{surface.icon}</span>
                    <span className="font-medium text-xs text-center">{surface.label}</span>
                    {selectedSurfaces.includes(surface.id) && (
                      <span className="text-green-400 text-xs">✓ Selected</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Square footage */}
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6">
              <h3 className="font-poppins font-semibold text-white text-lg mb-5">
                2. Total square footage
              </h3>
              <div className="mb-4">
                <input
                  type="number"
                  placeholder="Enter square footage"
                  value={sqFt}
                  onChange={(e) => setSqFt(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 font-inter focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 text-base"
                />
                <p className="text-gray-500 text-xs font-inter mt-2">
                  House exterior tip: measure perimeter × average height. Most 2-story homes: 2,000–3,000 sq ft.
                </p>
              </div>

              {/* Quick size buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Small (1,000)", value: "1000" },
                  { label: "Medium (2,000)", value: "2000" },
                  { label: "Large (3,500)", value: "3500" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSqFt(opt.value)}
                    className={`px-3 py-1.5 text-xs rounded-lg font-inter transition-all ${
                      sqFt === opt.value
                        ? "bg-green-500/20 border border-green-500/40 text-green-300"
                        : "bg-white/5 border border-white/10 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimate display */}
            {estimate && estimate.sq > 0 && selectedSurfaces.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-600/20 border border-green-500/30 rounded-2xl p-6"
              >
                <p className="text-green-300 text-sm font-inter mb-2 font-semibold">
                  Estimated Range
                </p>
                <p className="font-poppins font-bold text-4xl text-white mb-1">
                  ${estimate.low.toLocaleString()} – ${estimate.high.toLocaleString()}
                </p>
                <p className="text-gray-400 text-sm font-inter">
                  {estimate.sq.toLocaleString()} sq ft · {selectedSurfaces.map(id => surfaces.find(s => s.id === id)?.label).join(", ")}
                </p>
                <div className="mt-3 pt-3 border-t border-green-500/20">
                  <p className="text-gray-500 text-xs font-inter">
                    *Rough estimate. Exact pricing after on-site assessment or photos. No obligation.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="font-poppins font-bold text-gray-900 text-xl mb-6">
                3. Your contact info
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 font-inter block mb-1.5">Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 font-inter text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 font-inter block mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 555-0199"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 font-inter text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 font-inter block mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="john@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 font-inter text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 font-inter block mb-1.5">Property Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="123 Main St, Springfield"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 font-inter text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
                  />
                </div>

                {/* Selected summary */}
                {selectedSurfaces.length > 0 && (
                  <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-sm font-inter text-green-800">
                    <span className="font-semibold">Services selected: </span>
                    {selectedSurfaces.map(id => surfaces.find(s => s.id === id)?.label).join(", ")}
                    {estimate && estimate.sq > 0 && ` · ${estimate.sq.toLocaleString()} sq ft`}
                    {estimate && estimate.sq > 0 && ` · Est. $${estimate.low}–$${estimate.high}`}
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-gray-700 font-inter block mb-1.5">Additional Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Any special considerations, best time to call, specific problem areas..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 font-inter text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-poppins font-bold rounded-xl transition-all duration-200 shadow-xl shadow-green-600/25 text-base"
                >
                  Get My Instant Quote →
                </motion.button>

                <p className="text-center text-gray-400 text-xs font-inter">
                  We respond within 2 hours · No obligation · Same-day often available
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
