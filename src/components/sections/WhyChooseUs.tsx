"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Sparkles,
  Layers,
  Lock,
  Wallet,
  Cpu,
  Search,
  Headphones,
  MessageSquare,
  Code2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Sparkles,
  Layers,
  Lock,
  Wallet,
  Cpu,
  Search,
  Headphones,
  MessageSquare,
  Code2,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose Altriora?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            What sets us apart from other digital agencies
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {whyChooseUs.map((reason) => {
            const Icon = iconMap[reason.icon] || Zap;

            return (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                {/* Icon */}
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="mb-1.5 text-base font-semibold text-gray-900">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-gray-600">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
