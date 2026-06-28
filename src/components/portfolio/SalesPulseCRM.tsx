"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "SalesPulse CRM",
  category: "CRM Dashboard",
  tech: "React • Django • PostgreSQL",
  description:
    "Customer relationship management dashboard with sales pipeline tracking, analytics, email integration, and team collaboration.",
  gradient: "from-blue-600 to-violet-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function SalesPulseCRM() {
  return <ProjectCard project={project} />;
}
