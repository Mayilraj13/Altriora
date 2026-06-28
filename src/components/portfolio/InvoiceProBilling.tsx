"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "InvoicePro Billing",
  category: "Billing Software",
  tech: "Vue.js • FastAPI • MySQL",
  description:
    "Automated billing and invoicing system with recurring payments, tax calculation, report generation, and multi-currency support.",
  gradient: "from-indigo-500 to-purple-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function InvoiceProBilling() {
  return <ProjectCard project={project} />;
}
