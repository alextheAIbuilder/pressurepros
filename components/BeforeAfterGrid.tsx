"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Colonial House Exterior",
    type: "House Washing",
    beforeBg: "from-[#5C5C47] to-[#4B4B3A]",
    afterBg: "from-[#f1f5f9] to-[#e2e8f0]",
    afterAccent: "rgba(22,163,74,0.1)",
    beforeEmoji: "🏚️",
    afterEmoji: "🏡",
    stat: "Mold & Algae Removed",
  },
  {
    id: 2,
    title: "Concrete Driveway",
    type: "Driveway Cleaning",
    beforeBg: "from-[#44403C] to-[#292524]",
    afterBg: "from-[#e5e7eb] to-[#d1d5db]",
    afterAccent: "rgba(22,163,74,0.08)",
    beforeEmoji: "🛣️",
    afterEmoji: "✨",
    stat: "10yr of Stains Gone",
  },
  {
    id: 3,
    title: "Cedar Deck",
    type: "Deck Restoration",
    beforeBg: "from-[#78350F] to-[#451A03]",
    afterBg: "from-[#FEF3C7] to-[#FDE68A]",
    afterAccent: "rgba(217,119,6,0.15)",
    beforeEmoji: "🌿",
    afterEmoji: "🪵",
    stat: "Ready for Staining",
  },
  {
    id: 4,
    title: "Asphalt Shingle Roof",
    type: "Roof Washing",
    beforeBg: "from-[#1f1f1f] to-[#374151]",
    afterBg: "from-[#374151] to-[#4B5563]",
    afterAccent: "rgba(22,163,74,0.1)",
    beforeEmoji: "🏗️",
    afterEmoji: "🏠",
    stat: "Black Streaks Removed",
  },
  {
    id: 5,
    title: "Retail Storefront",
    type: "Commercial Wash",
    beforeBg: "from-[#4B5563] to-[#374151]",
    afterBg: "from-[#f8fafc] to-[#f1f5f9]",
    afterAccent: "rgba(22,163,74,0.08)",
    beforeEmoji: "🏪",
    afterEmoji: "🏬",
    stat: "Graffiti Removed",
  },
  {
    id: 6,
    title: "Brick Patio",
    type: "Patio Cleaning",
    beforeBg: "from-[#7C2D12] to-[#431407]",
    afterBg: "from-[#FCA5A5] to-[#F87171]",
    afterAccent: "rgba(239,68,68,0.1)",
    beforeEmoji: "🧱",
    afterEmoji: "🏡",
    stat: "Moss & Lichen Gone",
  },
];

function GalleryCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-2xl overflow-hidden border border-gray-200 hover:border-green-300 hover:shadow-2xl transition-all duration-500"
    >
      {/* Before (visible by default) */}
      <div className={`relative w-full aspect-[4/3] bg-gradient-to-br ${project.beforeBg} transition-all duration-500`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-3">{project.beforeEmoji}</div>
            <span className="text-white/70 text-xs font-inter uppercase tracking-widest font-semibold">Before</span>
          </div>
        </div>

        {/* After overlay — slides in on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.afterBg} flex items-center justify-center transition-all duration-500 opacity-0 group-hover:opacity-100`}
          style={{ background: `linear-gradient(135deg, ${project.afterBg.replace('from-', '').replace('to-', '')})` }}
        >
          <div
            className="absolute inset-0"
            style={{ background: `radial-gradient(ellipse at 50% 50%, ${project.afterAccent} 0%, transparent 70%)` }}
          />
          <div className="relative z-10 text-center">
            <div className="text-5xl mb-3">{project.afterEmoji}</div>
            <span className="text-green-700 text-xs font-inter uppercase tracking-widest font-bold">After</span>
          </div>
        </div>

        {/* Hover label */}
        <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full font-inter">
            After ✓
          </span>
        </div>

        {/* Before label */}
        <div className="absolute top-3 left-3 z-20 group-hover:opacity-0 transition-opacity duration-300">
          <span className="bg-black/40 text-white text-xs font-semibold px-2.5 py-1 rounded-full font-inter">
            Before
          </span>
        </div>
      </div>

      {/* Card footer */}
      <div className="p-4 bg-white">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-poppins font-bold text-gray-900 text-base">{project.title}</h3>
            <p className="text-gray-500 text-xs font-inter mt-0.5">{project.type}</p>
          </div>
          <span className="flex-shrink-0 text-xs font-inter font-semibold text-green-700 bg-green-50 border border-green-200 px-2 py-1 rounded-md">
            {project.stat}
          </span>
        </div>

        {/* Hover hint */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-gray-400 text-xs font-inter">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Hover to see result
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfterGrid() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            Proof of Results
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            Before &amp; After Gallery
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-inter">
            Hover over any card to reveal the dramatic transformation. 
            Real results from real customers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <GalleryCard key={project.id} project={project} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#quote"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all duration-200 font-poppins shadow-xl shadow-green-600/20"
          >
            Get Results Like These
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
