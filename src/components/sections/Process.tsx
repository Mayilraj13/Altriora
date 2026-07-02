"use client";

import { motion } from "framer-motion";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  HeartHandshake,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { processSteps } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Search,
  ClipboardList,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  HeartHandshake,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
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

const numberColors = [
  "from-blue-600 to-blue-400",
  "from-cyan-500 to-teal-400",
  "from-violet-500 to-purple-400",
  "from-amber-500 to-orange-400",
  "from-emerald-500 to-green-400",
  "from-rose-500 to-pink-400",
  "from-indigo-500 to-blue-400",
];

const cardAccents = [
  "bg-blue-50 border-blue-100",
  "bg-cyan-50 border-cyan-100",
  "bg-violet-50 border-violet-100",
  "bg-amber-50 border-amber-100",
  "bg-emerald-50 border-emerald-100",
  "bg-rose-50 border-rose-100",
  "bg-indigo-50 border-indigo-100",
];

const iconBgColors = [
  "bg-blue-100 text-blue-600",
  "bg-cyan-100 text-cyan-600",
  "bg-violet-100 text-violet-600",
  "bg-amber-100 text-amber-600",
  "bg-emerald-100 text-emerald-600",
  "bg-rose-100 text-rose-600",
  "bg-indigo-100 text-indigo-600",
];

function Card({ step, index }: { step: (typeof processSteps)[0]; index: number }) {
  const Icon = iconMap[step.icon] || Search;
  const isLastRow1 = index === 3;

  return (
    <motion.div variants={cardVariants} className="group relative">
      {/* Down arrow break between rows (desktop, on last of row 1 = index 3) */}
      {isLastRow1 && (
        <div className="hidden lg:block absolute -bottom-[18px] left-1/2 -translate-x-1/2 z-20">
          <ArrowDown className="h-5 w-5 text-primary/30" />
        </div>
      )}
      <div
        className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${cardAccents[index]} bg-white/80 backdrop-blur-sm hover:shadow-xl`}
      >
        <div
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${numberColors[index]}`}
        />
        <div className="relative flex items-start justify-between mb-3">
          <span
            className={`inline-flex items-center justify-center h-10 w-10 rounded-xl text-sm font-bold text-white bg-gradient-to-br shadow-md ${numberColors[index]}`}
          >
            {step.step}
          </span>
          <span
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs ${iconBgColors[index]}`}
          >
            <Icon className="h-4.5 w-4.5" />
          </span>
        </div>
        <h3 className="mb-1.5 text-base font-bold text-gray-900">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-gray-600">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/30" />
      <div className="absolute top-40 right-0 w-[500px] h-[500px] blur-shape bg-primary/5 rounded-full" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] blur-shape bg-accent/5 rounded-full" />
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
            Our Process
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How We Bring Your Ideas to Life
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A proven 7-step methodology that ensures quality, transparency, and
            timely delivery for every project.
          </p>
        </motion.div>

        {/* ── Desktop layout (lg+) ── */}
        <div className="hidden lg:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-4 gap-5"
          >
            {/* Row 1: steps 1-4 left to right */}
            <Card step={processSteps[0]} index={0} />
            <div className="relative">
              <div className="absolute -left-[18px] top-[72px] z-20">
                <ArrowRight className="h-5 w-5 text-primary/30" />
              </div>
              <Card step={processSteps[1]} index={1} />
            </div>
            <div className="relative">
              <div className="absolute -left-[18px] top-[72px] z-20">
                <ArrowRight className="h-5 w-5 text-primary/30" />
              </div>
              <Card step={processSteps[2]} index={2} />
            </div>
            <div className="relative">
              <div className="absolute -left-[18px] top-[72px] z-20">
                <ArrowRight className="h-5 w-5 text-primary/30" />
              </div>
              <Card step={processSteps[3]} index={3} />
            </div>

            {/* Spacer column to create a new row */}
            <div className="col-span-4 h-5" />

            {/* Row 2: steps 7, 6, 5 right-to-left with a blank first cell */}
            <div />
            <div className="relative">
              <div className="absolute -right-[18px] top-[72px] z-20">
                <ArrowLeft className="h-5 w-5 text-primary/30" />
              </div>
              <Card step={processSteps[6]} index={6} />
            </div>
            <div className="relative">
              <div className="absolute -right-[18px] top-[72px] z-20">
                <ArrowLeft className="h-5 w-5 text-primary/30" />
              </div>
              <Card step={processSteps[5]} index={5} />
            </div>
            <Card step={processSteps[4]} index={4} />
          </motion.div>
        </div>

        {/* ── Mobile/tablet layout (< lg) ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="lg:hidden grid gap-5 sm:grid-cols-2"
        >
          {processSteps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < processSteps.length - 1 && (
                <div className="absolute -bottom-[14px] left-1/2 -translate-x-1/2 z-20">
                  <ArrowDown className="h-4 w-4 text-primary/20" />
                </div>
              )}
              <Card step={step} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
