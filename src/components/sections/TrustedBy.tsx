"use client";

import { motion } from "framer-motion";

const industries = [
  "Startups",
  "Businesses",
  "Schools",
  "Hospitals",
  "Restaurants",
  "Retail",
  "Manufacturing",
  "Technology Companies",
  "E-Commerce",
  "NGOs",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export default function TrustedBy() {
  // Duplicate for seamless marquee scroll
  const items = [...industries, ...industries];

  return (
    <section id="trusted" className="py-12 md:py-16 overflow-hidden bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Industries Worldwide
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We serve businesses across a diverse range of sectors
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-gray-50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-gray-50 to-transparent" />

          <div className="flex gap-3 animate-marquee py-4">
            {items.map((industry, index) => (
              <motion.span
                key={`${industry}-${index}`}
                custom={index % industries.length}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="inline-flex shrink-0 items-center rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-blue-200 hover:text-blue-600"
              >
                {industry}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
