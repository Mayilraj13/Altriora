"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "MediCare Hospital",
  category: "Hospital Management",
  tech: "Next.js • FastAPI • MongoDB",
  description:
    "Hospital management platform with patient records, appointment scheduling, pharmacy management, and insurance integration.",
  gradient: "from-red-500 to-pink-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function MediCareHospital() {
  return <ProjectCard project={project} />;
}
