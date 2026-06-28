"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "Bella Vista Restaurant",
  category: "Restaurant Website",
  tech: "Next.js • Tailwind CSS • Node.js",
  description:
    "A modern restaurant website with online reservations, digital menu, and delivery integration for a premium Italian dining experience.",
  gradient: "from-amber-500 to-orange-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function BellaVistaRestaurant() {
  return <ProjectCard project={project} />;
}
