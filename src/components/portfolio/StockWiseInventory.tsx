"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "StockWise Inventory",
  category: "Inventory Software",
  tech: "React • Node.js • MongoDB",
  description:
    "Inventory management system with real-time stock tracking, barcode scanning, supplier management, and demand forecasting.",
  gradient: "from-slate-500 to-gray-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function StockWiseInventory() {
  return <ProjectCard project={project} />;
}
