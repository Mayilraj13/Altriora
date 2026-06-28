"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/lib/data";

const categoryColors: Record<string, string> = {
  AI: "default",
  "Web Development": "accent",
  "Mobile Development": "success",
  SEO: "warning",
  Technology: "secondary",
};

export default function Blog() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const featured = blogPosts[0];
  const rest = blogPosts.slice(1, 4);

  return (
    <section
      id="blog"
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
            Blog
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Latest Insights
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Expert articles on technology, AI, business growth, and digital
            product development
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-900 to-gray-800 shadow-sm lg:row-span-2"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
              {/* Category */}
              <Badge
                variant={
                  (categoryColors[featured.category] as "default" | "secondary" | "accent" | "success" | "warning") ||
                  "default"
                }
                className="mb-3 w-fit"
              >
                {featured.category}
              </Badge>

              {/* Title */}
              <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                {featured.title}
              </h3>

              {/* Excerpt */}
              <p className="mb-4 text-sm leading-relaxed text-gray-300 line-clamp-2">
                {featured.excerpt}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {featured.readTime}
                </span>
              </div>

              {/* Read more */}
              <div className="mt-4">
                <span className="inline-flex items-center gap-1 text-sm font-medium text-white/80 transition-colors group-hover:text-white">
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* Side Posts */}
          <div className="flex flex-col gap-4">
            {rest.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="group flex cursor-pointer items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                {/* Color accent bar */}
                <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                  <span className="text-xl font-bold text-primary/30">
                    {post.title.charAt(0)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Category */}
                  <Badge
                    variant={
                      (categoryColors[post.category] as "default" | "secondary" | "accent" | "success" | "warning") ||
                      "default"
                    }
                    className="mb-1.5"
                  >
                    {post.category}
                  </Badge>

                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                    {post.excerpt}
                  </p>

                  <div className="mt-2 flex items-center gap-3 text-[10px] text-gray-400">
                    <span>
                      {post.date}
                    </span>
                    <span>&middot;</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Button variant="outline" size="lg" className="rounded-full">
            View All Articles
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
