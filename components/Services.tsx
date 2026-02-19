"use client";

import { motion } from "framer-motion";

const services = [
  {
    id: "house",
    name: "House Washing",
    description:
      "Soft-wash technique removes mold, mildew, algae, and dirt from all exterior surfaces including siding, brick, stucco, and wood. Safe for all surfaces.",
    price: "$0.15–0.25",
    unit: "/ sq ft",
    highlight: "Most Popular",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12h6v10" />
      </svg>
    ),
    features: ["Soft-wash safe technique", "All siding types", "2-story capable", "Eco-friendly soap"],
    color: "green",
  },
  {
    id: "driveway",
    name: "Driveway Cleaning",
    description:
      "High-pressure surface cleaning removes oil stains, tire marks, weeds, and years of embedded grime from concrete and asphalt driveways.",
    price: "$0.10–0.20",
    unit: "/ sq ft",
    highlight: null,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v8a2 2 0 002 2h4a2 2 0 002-2V7M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M8 7H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
      </svg>
    ),
    features: ["Oil stain treatment", "Surface cleaner attachment", "Concrete & asphalt", "Sealing available"],
    color: "gray",
  },
  {
    id: "deck",
    name: "Deck & Patio",
    description:
      "Restore weathered wood, composite, or concrete surfaces. Safe low-pressure washing that won't splinter wood or damage composite materials.",
    price: "$0.15–0.30",
    unit: "/ sq ft",
    highlight: null,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    features: ["Wood & composite safe", "Stain prep ready", "Mold & algae removal", "Furniture moved"],
    color: "gray",
  },
  {
    id: "commercial",
    name: "Commercial",
    description:
      "Fleet pressure washing for storefronts, parking lots, loading docks, dumpster pads, and commercial buildings. Flexible scheduling.",
    price: "Custom",
    unit: "quote",
    highlight: null,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    features: ["After-hours scheduling", "Fleet discounts", "Monthly contracts", "Invoicing available"],
    color: "gray",
  },
  {
    id: "roof",
    name: "Roof Washing",
    description:
      "Soft-wash roof cleaning removes black streaks (Gloeocapsa Magma algae), lichen, and moss. Extends roof life and improves curb appeal dramatically.",
    price: "$0.20–0.40",
    unit: "/ sq ft",
    highlight: "Extends Roof Life",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      </svg>
    ),
    features: ["Soft-wash only", "Removes algae & lichen", "Shingle-safe solution", "No walking on roof"],
    color: "gray",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            What We Clean
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-inter">
            From residential soft-wash to commercial high-pressure — we have the equipment and expertise for every surface.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`relative group rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl ${
                service.id === "house"
                  ? "border-green-200 bg-green-50 hover:border-green-300 hover:shadow-green-100"
                  : "border-gray-200 bg-white hover:border-green-200 hover:shadow-gray-100"
              }`}
            >
              {/* Badge */}
              {service.highlight && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full font-inter shadow-md shadow-green-600/20">
                    {service.highlight}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl mb-4 ${
                service.id === "house" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-green-100 group-hover:text-green-700"
              } transition-all duration-200`}>
                {service.icon}
              </div>

              <h3 className="font-poppins font-bold text-xl text-gray-900 mb-2">
                {service.name}
              </h3>

              <p className="text-gray-500 text-sm font-inter leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600 font-inter">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="flex items-baseline gap-1 pt-4 border-t border-gray-100">
                <span className={`text-xl font-bold font-poppins ${service.id === "house" ? "text-green-700" : "text-gray-800"}`}>
                  {service.price}
                </span>
                <span className="text-gray-400 text-sm font-inter">{service.unit}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
