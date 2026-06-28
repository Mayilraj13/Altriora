"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Building2,
  Palette,
  TrendingUp,
  Shield,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Brain,
  Building2,
  Palette,
  TrendingUp,
  Shield,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-16 md:py-24 overflow-hidden dark:bg-transparent">
      {/* Subtle background orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 blur-shape-sm bg-primary/5" />
      <div className="absolute bottom-0 left-0 w-80 h-80 blur-shape-sm bg-accent/5" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            What We Offer
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe;

            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/60 shadow-sm hover:shadow-xl dark:hover:shadow-gray-900/50 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top colored bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: service.color }}
                />

                {/* Corner glow */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-[0.06] pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${service.color}, transparent 70%)` }}
                />

                <div className="p-6">
                  {/* Icon row */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${service.color}15`,
                        color: service.color,
                      }}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-2">
                    {service.items.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400"
                      >
                        <span
                          className="mt-[5px] h-[5px] w-[5px] shrink-0 rounded-full"
                          style={{ backgroundColor: service.color }}
                        />
                        {item}
                      </li>
                    ))}
                    {service.items.length > 4 && (
                      <li className="text-xs font-medium text-gray-400 dark:text-gray-500 pl-[18px]">
                        +{service.items.length - 4} more
                      </li>
                    )}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
