"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Springfield",
    rating: 5,
    date: "2 weeks ago",
    service: "House Washing",
    text: "I couldn't believe how different my house looked after they finished. 15 years of grime just gone in a couple hours. My neighbors actually thought I painted the whole house. Absolutely worth every penny.",
    avatar: "S",
    avatarColor: "bg-pink-500",
  },
  {
    id: 2,
    name: "Mike T.",
    location: "Riverside",
    rating: 5,
    date: "1 month ago",
    service: "Driveway + House",
    text: "They showed up on time, worked fast, and my driveway looks brand new. That oil stain from my old car — GONE. I'm signing up for the annual package. Highly recommend to anyone in the area.",
    avatar: "M",
    avatarColor: "bg-blue-500",
  },
  {
    id: 3,
    name: "Jennifer K.",
    location: "Oakwood",
    rating: 5,
    date: "3 weeks ago",
    service: "Roof Washing",
    text: "Had those black streaks on my roof for years. I thought I'd need a new roof! The team soft-washed it in about 2 hours and it looks amazing. They were super careful and professional throughout.",
    avatar: "J",
    avatarColor: "bg-purple-500",
  },
  {
    id: 4,
    name: "Robert H.",
    location: "Mapleville",
    rating: 5,
    date: "2 months ago",
    service: "Commercial Cleaning",
    text: "We hired PressurePros for our strip mall — 8 storefronts plus the parking lot. They came in over a weekend and did an incredible job. The monthly contract is a no-brainer for us.",
    avatar: "R",
    avatarColor: "bg-orange-500",
  },
  {
    id: 5,
    name: "Amanda L.",
    location: "Cedartown",
    rating: 5,
    date: "5 weeks ago",
    service: "Deck Restoration",
    text: "My deck was gray and covered in moss. I was literally about to tear it out. PressurePros transformed it in one afternoon. Now it's ready for staining and looks better than it did when it was built.",
    avatar: "A",
    avatarColor: "bg-teal-500",
  },
  {
    id: 6,
    name: "David P.",
    location: "Hillcrest",
    rating: 5,
    date: "1 month ago",
    service: "Spring Package",
    text: "Booked the Spring Refresh package — house, driveway, and walkway. The whole thing was done in half a day. The before/after was unreal. My wife cried (happy tears!) when she saw the driveway. 10/10 service.",
    avatar: "D",
    avatarColor: "bg-green-600",
  },
];

export default function Reviews() {
  const [visibleCount, setVisibleCount] = useState(3);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-green-600 text-sm font-semibold uppercase tracking-widest mb-3 font-inter">
            What Customers Say
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-gray-900 mb-4">
            Real Reviews
          </h2>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl px-6 py-4 mt-2">
            <div className="text-center">
              <div className="font-poppins font-bold text-4xl text-gray-900">4.9</div>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="h-10 w-px bg-green-200" />
            <div className="text-left">
              <div className="font-poppins font-semibold text-gray-900">800+ Reviews</div>
              <div className="text-gray-500 text-sm font-inter">Google · Facebook · Yelp</div>
            </div>
          </div>
        </motion.div>

        {/* Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, visibleCount).map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-green-300 hover:shadow-lg hover:shadow-green-50 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm font-inter leading-relaxed mb-5 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${review.avatarColor} flex items-center justify-center text-white font-bold text-sm font-poppins`}>
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-gray-900 text-sm">{review.name}</div>
                    <div className="text-gray-400 text-xs font-inter">{review.location} · {review.date}</div>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 font-inter font-semibold px-2 py-1 rounded-md border border-green-200">
                  {review.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load more */}
        {visibleCount < reviews.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount(reviews.length)}
              className="px-8 py-3.5 border-2 border-gray-200 hover:border-green-500 text-gray-700 hover:text-green-700 font-poppins font-semibold rounded-xl transition-all duration-200 text-sm"
            >
              Load More Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
