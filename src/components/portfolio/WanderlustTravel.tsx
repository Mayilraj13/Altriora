"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "Wanderlust Travel",
  category: "Travel Booking",
  tech: "React • Node.js • MySQL",
  description:
    "Travel booking platform with flight and hotel search, itinerary planning, user reviews, and secure payment gateway.",
  gradient: "from-purple-500 to-indigo-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function WanderlustTravel() {
  return <ProjectCard project={project} />;
}
