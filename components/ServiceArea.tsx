"use client";

import { motion } from "framer-motion";

const cities = [
  "Springfield", "Riverside", "Oakwood", "Mapleville", "Cedartown",
  "Hillcrest", "Lakewood", "Pinehurst", "Valley Falls", "Westbrook",
  "Greenfield", "Stonewood", "Birchwood", "Elmhurst", "Fairview",
  "Northgate", "Southpark", "Eastridge", "Westside", "Clearwater",
];

const features = [
  { icon: "📍", label: "50-mile radius", desc: "We come to you anywhere within 50 miles" },
  { icon: "⚡", label: "Same-day available", desc: "Many jobs booked and done the same day" },
  { icon: "🚚", label: "No travel fees", desc: "Free travel within our standard service area" },
  { icon: "📅", label: "Weekends available", desc: "We work Saturdays and Sundays" },
];

export default function ServiceArea() {
  return (
    <section id="area" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            Where We Work
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            Our Service Area
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-inter">
            We serve a wide area with no travel fees. Don&apos;t see your city? Give us a call — 
            we may still be able to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-xl aspect-square bg-gradient-to-br from-green-50 to-green-100">
              {/* Decorative map background */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: "radial-gradient(circle at 50% 50%, rgba(22,163,74,0.1) 0%, transparent 70%), repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(22,163,74,0.05) 50px, rgba(22,163,74,0.05) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(22,163,74,0.05) 50px, rgba(22,163,74,0.05) 51px)",
                }}
              />

              {/* Service radius circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Outer ring */}
                  <div className="w-80 h-80 rounded-full border-2 border-dashed border-green-300 opacity-50" />
                  {/* Inner ring */}
                  <div className="absolute inset-8 rounded-full border-2 border-green-400 opacity-30 bg-green-400/10" />
                  {/* Center pin */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-600/30 mb-2">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <span className="text-green-800 font-poppins font-bold text-sm">Our Base</span>
                    </div>
                  </div>

                  {/* Pulsing ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-green-500/40 animate-ping" style={{ animationDuration: "3s" }} />
                </div>
              </div>

              {/* 50-mile badge */}
              <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-xl font-poppins font-bold text-sm shadow-lg">
                50-Mile Radius
              </div>
            </div>
          </motion.div>

          {/* Cities + Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {features.map((feat) => (
                <div key={feat.label} className="p-4 rounded-xl border border-gray-200 bg-white hover:border-green-300 hover:shadow-md transition-all">
                  <div className="text-2xl mb-1">{feat.icon}</div>
                  <div className="font-poppins font-semibold text-gray-900 text-sm mb-0.5">{feat.label}</div>
                  <div className="text-gray-500 text-xs font-inter">{feat.desc}</div>
                </div>
              ))}
            </div>

            {/* Cities */}
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-4">
              Cities We Serve
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {cities.map((city) => (
                <motion.span
                  key={city}
                  whileHover={{ scale: 1.05 }}
                  className="text-sm font-inter px-3 py-1.5 bg-white border border-gray-200 hover:border-green-400 hover:text-green-700 text-gray-600 rounded-full cursor-default transition-all"
                >
                  📍 {city}
                </motion.span>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-green-50 border border-green-200">
              <p className="text-gray-700 text-sm font-inter">
                <span className="font-semibold text-green-700">Don&apos;t see your city?</span>{" "}
                We&apos;re always expanding. Call{" "}
                <a href="tel:+15555550199" className="font-bold text-green-600 hover:text-green-700">
                  (555) 555-0199
                </a>{" "}
                and we&apos;ll let you know if we can service your area.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
