"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BellaVistaRestaurant,
  EduTrackSchoolERP,
  MediCareHospital,
  FitZoneGym,
  WanderlustTravel,
  HomeScoutRealty,
  QuickBiteDelivery,
  SalesPulseCRM,
  InvoiceProBilling,
  ShopWaveStore,
  AssistBotAI,
  StockWiseInventory,
} from "@/components/portfolio";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" ref={ref} className="relative py-16 md:py-24 bg-gray-50/50 dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Our Work
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Real projects we have delivered for clients across industries
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <BellaVistaRestaurant />
          <EduTrackSchoolERP />
          <MediCareHospital />
          <FitZoneGym />
          <WanderlustTravel />
          <HomeScoutRealty />
          <QuickBiteDelivery />
          <SalesPulseCRM />
          <InvoiceProBilling />
          <ShopWaveStore />
          <AssistBotAI />
          <StockWiseInventory />
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Button variant="outline" size="lg" className="rounded-full border-2 px-8">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
