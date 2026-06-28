"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  HeartHandshake,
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

export default function Process() {
  return (
    <section id="process" className="relative bg-white py-16 md:py-24">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #2563EB 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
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

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop center, mobile left) */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-accent/30 to-primary/30 hidden md:block md:left-1/2 md:-translate-x-px" />
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-accent/30 to-primary/30 md:hidden" />

          {processSteps.map((step, index) => {
            const Icon = iconMap[step.icon] || Search;
            const isEven = index % 2 === 0;

            return (
              <ProcessStep
                key={step.step}
                step={step}
                icon={Icon}
                index={index}
                isEven={isEven}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  icon: Icon,
  index,
  isEven,
}: {
  step: (typeof processSteps)[0];
  icon: LucideIcon;
  index: number;
  isEven: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="relative flex flex-col md:flex-row items-start gap-6 pb-12 last:pb-0"
    >
      {/* Desktop: alternate sides */}
      {/* Mobile: always left */}
      <div
        className={`flex-1 ${
          isEven
            ? "md:text-right md:pr-12 md:order-1"
            : "md:text-left md:pl-12 md:order-3"
        } order-2 md:order-none`}
      >
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Step {step.step}
          </span>
          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 max-w-md">
            {step.description}
          </p>
        </motion.div>
      </div>

      {/* Center: Icon circle */}
      <div className="relative z-10 flex shrink-0 order-1 md:order-2">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary to-accent shadow-lg"
        >
          <Icon className="h-5 w-5 text-white" />
        </motion.div>
      </div>

      {/* Empty space for the other side on desktop */}
      <div
        className={`flex-1 ${
          isEven ? "md:order-3" : "md:order-1"
        } hidden md:block`}
      />
    </div>
  );
}
