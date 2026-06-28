"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  BarChart3,
  Sparkles,
  Zap,
  Globe,
  Smartphone,
  Brain,
  ArrowRight,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const scrollToSection = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const trustedIndustries = [
  "Startups",
  "E-Commerce",
  "Healthcare",
  "Education",
  "Real Estate",
  "Fintech",
  "Hospitality",
  "Entertainment",
];

const floatingIcons = [
  { Icon: Code2, className: "top-[15%] left-[8%] text-primary/30" },
  { Icon: BarChart3, className: "top-[25%] right-[12%] text-accent/30" },
  { Icon: Sparkles, className: "top-[45%] left-[5%] text-yellow-400/30" },
  { Icon: Zap, className: "top-[60%] right-[8%] text-primary/30" },
  { Icon: Globe, className: "top-[35%] left-[12%] text-accent/25" },
  { Icon: Smartphone, className: "top-[70%] left-[10%] text-primary/25" },
  { Icon: Brain, className: "top-[50%] right-[6%] text-green-400/30" },
  { Icon: Play, className: "top-[20%] right-[15%] text-accent/25" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #020617 0%, #0F172A 60%, #0B1121 100%)",
      }}
    >
      {/* ── Animated Gradient Orbs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top-left cyan orb */}
        <div
          className="blur-shape animate-float"
          style={{
            width: "500px",
            height: "500px",
            top: "-10%",
            left: "-5%",
            background:
              "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
            opacity: 0.5,
          }}
        />
        {/* Center-right blue orb */}
        <div
          className="blur-shape animate-float-delayed"
          style={{
            width: "600px",
            height: "600px",
            top: "20%",
            right: "-10%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
            opacity: 0.4,
          }}
        />
        {/* Bottom-left purple orb */}
        <div
          className="blur-shape animate-pulse-slow"
          style={{
            width: "400px",
            height: "400px",
            bottom: "-5%",
            left: "10%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
            opacity: 0.3,
          }}
        />
      </div>

      {/* ── Grid Pattern Overlay ── */}
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      {/* ── Floating Icons (desktop only) ── */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {floatingIcons.map((item, i) => (
          <div
            key={i}
            className={cn(
              "absolute",
              i % 2 === 0 ? "animate-float" : "animate-float-delayed",
              item.className
            )}
          >
            <item.Icon size={32} />
          </div>
        ))}

        {/* Code snippet card */}
        <motion.div
          className="absolute top-[18%] right-[18%] glass-dark rounded-xl p-3 shadow-lg border border-white/5"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Code2 className="text-primary" size={20} />
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-16 rounded-full bg-primary/20" />
            <div className="h-1.5 w-12 rounded-full bg-accent/20" />
          </div>
        </motion.div>

        {/* Analytics card */}
        <motion.div
          className="absolute top-[55%] left-[6%] glass-dark rounded-xl p-3 shadow-lg border border-white/5"
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <BarChart3 className="text-accent" size={20} />
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-14 rounded-full bg-accent/20" />
            <div className="h-1.5 w-10 rounded-full bg-primary/20" />
          </div>
        </motion.div>

        {/* AI brain card */}
        <motion.div
          className="absolute bottom-[25%] right-[10%] glass-dark rounded-xl p-3 shadow-lg border border-white/5"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <Brain className="text-green-400" size={20} />
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-12 rounded-full bg-green-400/20" />
            <div className="h-1.5 w-8 rounded-full bg-accent/20" />
          </div>
        </motion.div>
      </div>

      {/* ── Main Content ── */}
      <motion.div
        className="container-section px-6 pt-32 pb-20 md:pt-40 md:pb-28 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
              <Sparkles size={14} />
              Award-Winning Digital Agency
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-bold leading-tight text-white"
          >
            Build Powerful{" "}
            <span className="text-gradient">Websites</span>
            {", "}
            <span className="text-gradient">Mobile Apps</span> &{" "}
            <span className="text-gradient-alt">AI Solutions</span>{" "}
            That Accelerate Business Growth.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            We help businesses transform ideas into scalable digital products
            with cutting-edge technologies and exceptional user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="gradient"
              size="xl"
              className="rounded-full group"
              onClick={() => scrollToSection("#contact")}
            >
              Get Free Consultation
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="rounded-full border-white/20 text-white hover:bg-white/10 hover:border-white/40"
              onClick={() => scrollToSection("#portfolio")}
            >
              <Play size={18} />
              View Portfolio
            </Button>
          </motion.div>
        </div>

        {/* ── Trusted By ── */}
        <motion.div
          variants={itemVariants}
          className="mt-20 md:mt-28 text-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">
            Trusted by businesses across industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto">
            {trustedIndustries.map((industry) => (
              <span
                key={industry}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80 transition-colors duration-300"
              >
                {industry}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── Bottom fade transition ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #F8FAFC)",
        }}
      />
    </section>
  );
}
