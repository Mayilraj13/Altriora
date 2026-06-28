"use client";

import ProjectCard from "@/components/portfolio/ProjectCard";
import type { ProjectData } from "@/components/portfolio/ProjectCard";

const project: ProjectData = {
  title: "AssistBot AI",
  category: "AI Chatbot",
  tech: "Python • OpenAI • LangChain",
  description:
    "Intelligent customer support chatbot with natural language understanding, knowledge base integration, and multi-channel deployment.",
  gradient: "from-emerald-500 to-teal-600",
  liveUrl: "#",
  githubUrl: "#",
};

export default function AssistBotAI() {
  return <ProjectCard project={project} />;
}
