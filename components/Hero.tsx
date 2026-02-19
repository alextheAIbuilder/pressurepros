"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Green accent glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-green-500/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 flex flex-col lg:flex-row items-center gap-12 min-h-screen">
        {/* Left: Content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/15 border border-green-500/25 text-green-400 text-sm font-medium mb-6 font-inter"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            #1 Rated Pressure Washing in the Area
          </motion.div>

          <h1 className="font-poppins font-bold leading-tight mb-6">
            <span className="text-white text-4xl sm:text-5xl lg:text-6xl block">
              Restore Your
            </span>
            <span className="text-4xl sm:text-5xl lg:text-6xl block">
              <span className="text-green-400" style={{ textShadow: "0 0 30px rgba(74,222,128,0.4)" }}>
                Home&apos;s Curb
              </span>
            </span>
            <span className="text-white text-4xl sm:text-5xl lg:text-6xl block">
              Appeal
            </span>
          </h1>

          <p className="text-gray-300 text-lg sm:text-xl max-w-lg mx-auto lg:mx-0 mb-8 font-inter leading-relaxed">
            Professional pressure washing that removes years of grime, mold, and stains. 
            We make surfaces look{" "}
            <span className="text-white font-semibold">brand new</span> — guaranteed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
            <motion.a
              href="#quote"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl font-poppins text-base shadow-xl shadow-green-600/30 transition-all duration-200"
            >
              Get Instant Quote →
            </motion.a>
            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl font-poppins text-base transition-all duration-200"
            >
              See Results
            </motion.a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6">
            {[
              { icon: "⭐", value: "4.9/5", label: "Rating" },
              { icon: "✓", value: "800+", label: "Jobs Done" },
              { icon: "🛡️", value: "100%", label: "Satisfaction" },
              { icon: "📅", value: "Same-Day", label: "Available" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-xl mb-0.5">{item.icon}</div>
                <div className="text-xl font-bold text-white font-poppins">{item.value}</div>
                <div className="text-xs text-gray-500 font-inter">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Before/After Slider */}
        <motion.div
          className="flex-1 w-full max-w-xl lg:max-w-none"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div
              ref={containerRef}
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10 shadow-2xl"
              onMouseDown={() => (isDragging.current = true)}
              onMouseUp={() => (isDragging.current = false)}
              onMouseLeave={() => (isDragging.current = false)}
              onMouseMove={(e) => isDragging.current && updateSlider(e.clientX)}
              onTouchStart={() => (isDragging.current = true)}
              onTouchEnd={() => (isDragging.current = false)}
              onTouchMove={(e) => isDragging.current && updateSlider(e.touches[0].clientX)}
            >
              {/* AFTER — clean house */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(160deg, #f8fafc 0%, #e2e8f0 30%, #cbd5e1 60%, #f1f5f9 100%)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(0,0,0,0.03) 20px, rgba(0,0,0,0.03) 21px)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{
                    background: "linear-gradient(to top, #e2e8f0 0%, transparent 100%)",
                  }}
                />
                {/* House silhouette simplified */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2">🏡</div>
                    <span className="text-green-700 font-poppins font-bold text-lg px-4 py-2 rounded-full bg-green-100 border border-green-300">
                      AFTER
                    </span>
                  </div>
                </div>
                {/* Green sparkle */}
                <div className="absolute inset-0"
                  style={{
                    background: "radial-gradient(ellipse at 60% 30%, rgba(22,163,74,0.15) 0%, transparent 50%)",
                  }}
                />
              </div>

              {/* BEFORE — dirty house */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(160deg, #4B4B3A 0%, #5C5C47 30%, #6B6B52 60%, #4B4B3A 100%)",
                  }}
                >
                  {/* Stain/grime simulation */}
                  <div className="absolute inset-0"
                    style={{
                      backgroundImage: "radial-gradient(ellipse at 25% 40%, rgba(0,0,0,0.3) 0%, transparent 40%), radial-gradient(ellipse at 75% 60%, rgba(139,90,43,0.3) 0%, transparent 30%), radial-gradient(ellipse at 50% 20%, rgba(0,0,0,0.2) 0%, transparent 30%)",
                    }}
                  />
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(0,0,0,0.1) 6px, rgba(0,0,0,0.1) 7px), repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(0,0,0,0.05) 10px, rgba(0,0,0,0.05) 11px)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🏚️</div>
                      <span className="text-gray-200 font-poppins font-bold text-lg px-4 py-2 rounded-full bg-gray-700/50 border border-gray-500/30">
                        BEFORE
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider handle */}
              <div
                className="absolute top-0 bottom-0 z-10 pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
              >
                <div className="absolute inset-0 w-0.5 bg-white/90 mx-auto" />
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-green-500 shadow-lg shadow-green-500/40 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
                  </svg>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-3 left-3 z-20">
                <span className="text-xs font-bold text-white/70 bg-black/40 px-2 py-1 rounded font-inter uppercase tracking-wide">Before</span>
              </div>
              <div className="absolute top-3 right-3 z-20">
                <span className="text-xs font-bold text-green-700 bg-green-100/90 px-2 py-1 rounded font-inter uppercase tracking-wide">After</span>
              </div>
            </div>

            <p className="text-center text-gray-500 text-sm mt-3 font-inter flex items-center justify-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
              </svg>
              Drag to reveal the transformation
            </p>
          </div>
        </motion.div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L1440 80L1440 30C1200 70 900 10 600 50C300 90 100 20 0 30L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
