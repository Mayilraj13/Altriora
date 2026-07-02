"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Smartphone,
  Cloud,
  Cpu,
} from "lucide-react";
import { techStack } from "@/lib/data";

const categoryMeta = [
  { key: "frontend", label: "Frontend", icon: Code2, color: "#2563EB", desc: "Building beautiful, responsive user interfaces with modern frameworks" },
  { key: "backend", label: "Backend", icon: Server, color: "#06B6D4", desc: "Scalable server-side architecture and API development" },
  { key: "databases", label: "Databases", icon: Database, color: "#F59E0B", desc: "Reliable data storage and management solutions" },
  { key: "mobile", label: "Mobile", icon: Smartphone, color: "#22C55E", desc: "Cross-platform mobile apps for iOS and Android" },
  { key: "cloud", label: "Cloud & DevOps", icon: Cloud, color: "#8B5CF6", desc: "Infrastructure, deployment, and CI/CD pipelines" },
  { key: "ai", label: "AI & ML", icon: Cpu, color: "#EC4899", desc: "Intelligent features, LLM integration, and data science" },
];

const techColors: Record<string, string> = {
  React: "#61DAFB",
  "Next.js": "#000000",
  "Vue.js": "#4FC08D",
  "Tailwind CSS": "#06B6D4",
  "Node.js": "#339933",
  Express: "#000000",
  Python: "#3776AB",
  FastAPI: "#009688",
  Django: "#092E20",
  MongoDB: "#47A248",
  PostgreSQL: "#4169E1",
  MySQL: "#4479A1",
  Firebase: "#FFCA28",
  Flutter: "#02569B",
  "React Native": "#61DAFB",
  AWS: "#FF9900",
  Docker: "#2496ED",
  Vercel: "#000000",
  Netlify: "#00C7B7",
  "GitHub Actions": "#2088FF",
  OpenAI: "#412991",
  Gemini: "#4285F4",
  Claude: "#D97706",
  TensorFlow: "#FF6F00",
  LangChain: "#1C3C3C",
  Pinecone: "#34D399",
};

export default function TechStack() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="tech"
      ref={ref}
      className="bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Technology
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Tech Stack
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Modern, battle-tested technologies we use to build world-class
            digital products
          </p>
        </motion.div>

        {/* Tech Categories */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categoryMeta.map((cat, catIndex) => {
            const items = techStack[cat.key as keyof typeof techStack] || [];
            const Icon = cat.icon;

            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="group rounded-2xl border border-gray-100 bg-gray-50/50 p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                {/* Category Header */}
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${cat.color}15` }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: cat.color }}
                    />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {cat.label}
                  </h3>
                </div>
                <p className="mb-4 text-xs text-gray-500 leading-relaxed">{cat.desc}</p>

                {/* Tech Items */}
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            techColors[tech.name] || "#64748B",
                        }}
                      />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
