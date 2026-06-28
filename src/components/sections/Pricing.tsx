"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { pricingPlans } from "@/lib/data";

export default function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Pricing
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Choose the plan that fits your needs. All plans include a free
            consultation and project discovery.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 items-start">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl border p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-primary/30 bg-primary/[0.02] shadow-lg shadow-primary/5 scale-[1.02] lg:scale-105"
                  : "border-gray-100 bg-white shadow-sm hover:shadow-md"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge
                    variant="default"
                    className="bg-primary text-white px-4 py-1 text-xs"
                  >
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Plan Name & Description */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  {plan.type === "custom" ? (
                    <span className="text-3xl font-bold text-gray-900">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span className="text-sm font-semibold text-gray-500">
                        $
                      </span>
                      <span className="text-4xl font-bold text-gray-900">
                        {plan.price?.toLocaleString()}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-500">
                  {plan.type === "custom" ? "Quote" : "One-Time Investment"}
                </p>
              </div>

              {/* CTA */}
              <Button
                variant={plan.popular ? "gradient" : "outline"}
                size="lg"
                className="mb-6 w-full rounded-full"
              >
                {plan.type === "custom" ? "Contact Us" : "Get Started"}
              </Button>

              {/* Features */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  What&apos;s Included
                </p>
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
                {plan.excluded?.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-gray-400"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="line-through">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 text-center text-sm text-gray-500"
        >
          All prices are in USD. Need a custom solution?{" "}
          <a
            href="#contact"
            className="font-medium text-primary hover:underline"
          >
            Contact us for a tailored quote
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
