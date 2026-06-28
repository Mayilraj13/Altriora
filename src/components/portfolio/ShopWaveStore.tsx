"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "ShopWave Store",
  category: "Ecommerce Platform",
  tech: "Next.js • Express • Stripe",
  description:
    "Full-featured ecommerce platform with product management, cart, checkout, inventory tracking, and analytics dashboard.",
  gradient: "from-pink-500 to-rose-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function ShopWaveStore() {
  return <ProjectCard project={project} />;
}
