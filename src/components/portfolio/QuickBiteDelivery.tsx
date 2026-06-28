"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "QuickBite Delivery",
  category: "Food Delivery App",
  tech: "Flutter • Node.js • MongoDB",
  description:
    "Food delivery mobile app with real-time tracking, restaurant management, order scheduling, and push notifications.",
  gradient: "from-orange-500 to-red-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function QuickBiteDelivery() {
  return <ProjectCard project={project} />;
}
