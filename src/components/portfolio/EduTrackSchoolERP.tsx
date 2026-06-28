"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "EduTrack School ERP",
  category: "School Management",
  tech: "React • Django • PostgreSQL",
  description:
    "Comprehensive school management system with attendance tracking, grade management, parent communication, and fee collection.",
  gradient: "from-blue-500 to-cyan-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function EduTrackSchoolERP() {
  return <ProjectCard project={project} />;
}
