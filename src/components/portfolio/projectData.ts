"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

export const projects: Record<string, { project: ProjectData; exportName: string; fileName: string }> = {
  "EduTrack School ERP": {
    exportName: "EduTrackSchoolERP",
    fileName: "EduTrackSchoolERP",
    project: {
      title: "EduTrack School ERP",
      category: "School Management",
      tech: "React • Django • PostgreSQL",
      description:
        "Comprehensive school management system with attendance tracking, grade management, parent communication, and fee collection.",
      gradient: "from-blue-500 to-cyan-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "MediCare Hospital": {
    exportName: "MediCareHospital",
    fileName: "MediCareHospital",
    project: {
      title: "MediCare Hospital",
      category: "Hospital Management",
      tech: "Next.js • FastAPI • MongoDB",
      description:
        "Hospital management platform with patient records, appointment scheduling, pharmacy management, and insurance integration.",
      gradient: "from-red-500 to-pink-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "FitZone Gym": {
    exportName: "FitZoneGym",
    fileName: "FitZoneGym",
    project: {
      title: "FitZone Gym",
      category: "Gym Website",
      tech: "Vue.js • Express • Firebase",
      description:
        "A fitness center website with membership management, class scheduling, trainer profiles, and online payment processing.",
      gradient: "from-green-500 to-emerald-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "Wanderlust Travel": {
    exportName: "WanderlustTravel",
    fileName: "WanderlustTravel",
    project: {
      title: "Wanderlust Travel",
      category: "Travel Booking",
      tech: "React • Node.js • MySQL",
      description:
        "Travel booking platform with flight and hotel search, itinerary planning, user reviews, and secure payment gateway.",
      gradient: "from-purple-500 to-indigo-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "HomeScout Realty": {
    exportName: "HomeScoutRealty",
    fileName: "HomeScoutRealty",
    project: {
      title: "HomeScout Realty",
      category: "Real Estate Portal",
      tech: "Next.js • Python • AWS",
      description:
        "Real estate marketplace with property listings, virtual tours, mortgage calculator, and agent dashboard.",
      gradient: "from-cyan-500 to-teal-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "QuickBite Delivery": {
    exportName: "QuickBiteDelivery",
    fileName: "QuickBiteDelivery",
    project: {
      title: "QuickBite Delivery",
      category: "Food Delivery App",
      tech: "Flutter • Node.js • MongoDB",
      description:
        "Food delivery mobile app with real-time tracking, restaurant management, order scheduling, and push notifications.",
      gradient: "from-orange-500 to-red-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "SalesPulse CRM": {
    exportName: "SalesPulseCRM",
    fileName: "SalesPulseCRM",
    project: {
      title: "SalesPulse CRM",
      category: "CRM Dashboard",
      tech: "React • Django • PostgreSQL",
      description:
        "Customer relationship management dashboard with sales pipeline tracking, analytics, email integration, and team collaboration.",
      gradient: "from-blue-600 to-violet-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "InvoicePro Billing": {
    exportName: "InvoiceProBilling",
    fileName: "InvoiceProBilling",
    project: {
      title: "InvoicePro Billing",
      category: "Billing Software",
      tech: "Vue.js • FastAPI • MySQL",
      description:
        "Automated billing and invoicing system with recurring payments, tax calculation, report generation, and multi-currency support.",
      gradient: "from-indigo-500 to-purple-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "ShopWave Store": {
    exportName: "ShopWaveStore",
    fileName: "ShopWaveStore",
    project: {
      title: "ShopWave Store",
      category: "Ecommerce Platform",
      tech: "Next.js • Express • Stripe",
      description:
        "Full-featured ecommerce platform with product management, cart, checkout, inventory tracking, and analytics dashboard.",
      gradient: "from-pink-500 to-rose-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "AssistBot AI": {
    exportName: "AssistBotAI",
    fileName: "AssistBotAI",
    project: {
      title: "AssistBot AI",
      category: "AI Chatbot",
      tech: "Python • OpenAI • LangChain",
      description:
        "Intelligent customer support chatbot with natural language understanding, knowledge base integration, and multi-channel deployment.",
      gradient: "from-emerald-500 to-teal-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
  "StockWise Inventory": {
    exportName: "StockWiseInventory",
    fileName: "StockWiseInventory",
    project: {
      title: "StockWise Inventory",
      category: "Inventory Software",
      tech: "React • Node.js • MongoDB",
      description:
        "Inventory management system with real-time stock tracking, barcode scanning, supplier management, and demand forecasting.",
      gradient: "from-slate-500 to-gray-600",
      liveUrl: "#",
      githubUrl: "#",
    },
  },
};
