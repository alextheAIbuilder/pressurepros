"use client";

import { motion } from "framer-motion";

const pricingRows = [
  {
    surface: "House Exterior",
    low: 0.15,
    high: 0.25,
    unit: "sq ft",
    example: "2,000 sq ft = $300–$500",
    note: "Soft-wash included",
    popular: true,
  },
  {
    surface: "Driveway (Concrete)",
    low: 0.10,
    high: 0.20,
    unit: "sq ft",
    example: "600 sq ft = $60–$120",
    note: "Includes edge cleaning",
    popular: false,
  },
  {
    surface: "Driveway (Asphalt)",
    low: 0.08,
    high: 0.15,
    unit: "sq ft",
    example: "600 sq ft = $48–$90",
    note: "Gentler pressure",
    popular: false,
  },
  {
    surface: "Deck or Patio",
    low: 0.15,
    high: 0.30,
    unit: "sq ft",
    example: "400 sq ft = $60–$120",
    note: "Prep for staining",
    popular: false,
  },
  {
    surface: "Roof Washing",
    low: 0.20,
    high: 0.40,
    unit: "sq ft",
    example: "1,500 sq ft = $300–$600",
    note: "Soft-wash only",
    popular: false,
  },
  {
    surface: "Fence (per linear ft)",
    low: 1.00,
    high: 2.50,
    unit: "lin ft",
    example: "100 ft = $100–$250",
    note: "Wood & vinyl",
    popular: false,
  },
  {
    surface: "Sidewalk / Walkway",
    low: 0.10,
    high: 0.20,
    unit: "sq ft",
    example: "200 sq ft = $20–$40",
    note: "Bundle discount",
    popular: false,
  },
  {
    surface: "Commercial (custom)",
    low: null,
    high: null,
    unit: null,
    example: "Call for a quote",
    note: "Flexible contracts",
    popular: false,
  },
];

const seasonalPackages = [
  {
    name: "Spring Refresh",
    price: "$299",
    savings: "Save $80",
    description: "House wash + driveway + walkway. The perfect post-winter reset.",
    includes: ["House exterior wash", "Driveway surface clean", "Front walkway", "Same-day scheduling"],
    color: "green",
  },
  {
    name: "Summer Prep",
    price: "$449",
    savings: "Save $120",
    description: "Everything in Spring + deck and patio so you're ready to entertain.",
    includes: ["House exterior wash", "Driveway surface clean", "Deck or patio (up to 500 sq ft)", "Patio furniture moved", "Same-day scheduling"],
    color: "blue",
    popular: true,
  },
  {
    name: "Fall Complete",
    price: "$599",
    savings: "Save $150",
    description: "Full property prep before winter. Includes roof wash to prevent ice dams.",
    includes: ["House exterior wash", "Roof soft-wash", "Driveway + walkways", "Deck & patio", "Gutters flushed"],
    color: "orange",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            Transparent Pricing
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            Per Sq Ft Pricing
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-inter">
            No flat rates that don&apos;t fit your property. You pay for what we clean — nothing more.
          </p>
        </motion.div>

        {/* Pricing Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-gray-200 overflow-hidden mb-20 shadow-lg shadow-gray-100"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-6 py-4 font-poppins font-semibold text-sm">Surface</th>
                  <th className="text-left px-6 py-4 font-poppins font-semibold text-sm">Price Range</th>
                  <th className="text-left px-6 py-4 font-poppins font-semibold text-sm hidden sm:table-cell">Example</th>
                  <th className="text-left px-6 py-4 font-poppins font-semibold text-sm hidden md:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, idx) => (
                  <tr
                    key={row.surface}
                    className={`border-t border-gray-100 transition-colors ${
                      row.popular ? "bg-green-50" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    } hover:bg-green-50/50`}
                  >
                    <td className="px-6 py-4 font-inter font-medium text-gray-900 text-sm">
                      <div className="flex items-center gap-2">
                        {row.surface}
                        {row.popular && (
                          <span className="text-xs bg-green-600 text-white px-1.5 py-0.5 rounded font-semibold">Popular</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-poppins font-bold text-green-700 text-sm">
                      {row.low !== null
                        ? `$${row.low.toFixed(2)}–$${row.high!.toFixed(2)}/${row.unit}`
                        : "Custom Quote"}
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm font-inter hidden sm:table-cell">
                      {row.example}
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-xs text-gray-400 font-inter bg-gray-100 px-2 py-1 rounded">
                        {row.note}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Seasonal Packages */}
        <div id="packages">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
              Best Value
            </span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              Seasonal Packages
            </h2>
            <p className="text-gray-500 text-lg font-inter max-w-xl mx-auto">
              Bundle services and save. Pre-scheduled packages get priority booking.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {seasonalPackages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-2xl border p-8 transition-all ${
                  pkg.popular
                    ? "border-green-400 shadow-2xl shadow-green-100 scale-[1.02]"
                    : "border-gray-200 hover:border-green-300 hover:shadow-lg"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-green-600 text-white text-sm font-bold px-4 py-1.5 rounded-full font-inter shadow-lg">
                      ★ Best Value
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-600 text-sm font-semibold font-inter uppercase tracking-wider">
                      {pkg.name}
                    </span>
                    <span className="text-xs font-bold text-white bg-green-600 px-2.5 py-1 rounded-full font-inter">
                      {pkg.savings}
                    </span>
                  </div>
                  <div className="text-4xl font-bold text-gray-900 font-poppins">{pkg.price}</div>
                  <p className="text-gray-500 text-sm font-inter mt-2">{pkg.description}</p>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700 font-inter">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#quote"
                  className={`block w-full text-center px-6 py-3.5 rounded-xl font-poppins font-semibold text-sm transition-all duration-200 ${
                    pkg.popular
                      ? "bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/20"
                      : "bg-gray-900 hover:bg-gray-700 text-white"
                  }`}
                >
                  Book {pkg.name}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
