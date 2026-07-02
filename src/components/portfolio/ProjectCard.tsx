"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch as Github, ArrowRight } from "lucide-react";

export interface ProjectData {
  title: string;
  category: string;
  tech: string;
  description: string;
  image?: string;
  gradient: string;
  liveUrl: string;
  githubUrl: string;
}

export const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft hover-lift transition-all duration-300"
    >
      {/* Project Image Placeholder */}
      <div
        className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.gradient}`}
        style={project.image ? { backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <span className="inline-block rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white border border-white/20">
            {project.category}
          </span>
        </div>

        {/* Tech badge on top right */}
        <div className="absolute top-3 right-3">
          <span className="inline-block rounded-full bg-black/30 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium text-white/90">
            {project.tech.split("•")[0]?.trim()}
          </span>
        </div>

        {/* Hover overlay with action buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <a
            href={project.liveUrl}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-transform duration-200 hover:scale-110"
            aria-label="View live"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={project.githubUrl}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-transform duration-200 hover:scale-110"
            aria-label="View source"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-5">
        <h3 className="mb-1 text-base font-semibold text-gray-900">
          {project.title}
        </h3>
        <p className="mb-3 text-sm leading-relaxed text-gray-600 line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
            {project.tech}
          </span>
          <a
            href={project.liveUrl}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Live Demo
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
