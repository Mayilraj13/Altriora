"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "HomeScout Realty",
  category: "Real Estate Portal",
  tech: "Next.js • Python • AWS",
  description:
    "Real estate marketplace with property listings, virtual tours, mortgage calculator, and agent dashboard.",
  gradient: "from-cyan-500 to-teal-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function HomeScoutRealty() {
  return <ProjectCard project={project} />;
}
