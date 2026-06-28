"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-20 md:py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-gray-900" />
      <div className="absolute inset-0 bg-grid-dark opacity-30" />

      {/* Gradient Orbs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10">
            <MessageSquare className="h-8 w-8 text-primary" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Ready to Build Your{" "}
            <span className="text-gradient">Next Digital Product</span>?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Let&apos;s discuss your project and create something extraordinary
            together. No commitment required — just a conversation about your
            vision.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="gradient"
              size="xl"
              className="rounded-full group"
              onClick={() => scrollToSection("#contact")}
            >
              Book Free Consultation
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="rounded-full border-white/20 text-white hover:bg-white/10 hover:border-white/40"
              onClick={() => scrollToSection("#portfolio")}
            >
              Start Your Project
            </Button>
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              Free consultation
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              No commitment required
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              Response within 24 hours
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
