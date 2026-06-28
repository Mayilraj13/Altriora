"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "FitZone Gym",
  category: "Gym Website",
  tech: "Vue.js • Express • Firebase",
  description:
    "A fitness center website with membership management, class scheduling, trainer profiles, and online payment processing.",
  gradient: "from-green-500 to-emerald-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function FitZoneGym() {
  return <ProjectCard project={project} />;
}
