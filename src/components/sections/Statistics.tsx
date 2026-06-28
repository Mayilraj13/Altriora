"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Briefcase,
  Users,
  Globe,
  Award,
  Clock,
  ThumbsUp,
} from "lucide-react";

interface Stat {
  label: string;
  value: number;
  suffix: string;
  format?: string;
  icon: React.ElementType;
}

const stats: Stat[] = [
  { label: "Projects Delivered", value: 280, suffix: "+", icon: Briefcase },
  { label: "Happy Clients", value: 180, suffix: "+", icon: Users },
  { label: "Countries Served", value: 24, suffix: "", icon: Globe },
  { label: "Years Experience", value: 8, suffix: "+", icon: Award },
  { label: "Support Availability", value: 247, suffix: "", format: "24/7", icon: Clock },
  { label: "Customer Satisfaction", value: 98, suffix: "%", icon: ThumbsUp },
];

function AnimatedCounter({
  target,
  suffix,
  format,
  isInView,
}: {
  target: number;
  suffix: string;
  format?: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    // If there's a special format like "24/7", just show it
    if (format) {
      setCount(0);
      return;
    }

    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target, format]);

  if (format) {
    return <span>{format}</span>;
  }

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      {/* Glass shine overlay */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-md">
          <Icon className="h-7 w-7 text-white" />
        </div>
        <div className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          <AnimatedCounter
            target={stat.value}
            suffix={stat.suffix}
            format={stat.format}
            isInView={isInView}
          />
        </div>
        <p className="mt-2 text-sm font-medium text-gray-600">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section className="relative py-16 md:py-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Impact in Numbers
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Measurable results that speak for themselves
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
