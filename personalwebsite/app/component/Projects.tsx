"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SectionLabel } from "./SectionLabel";
import projectsData from "@/lib/projects.json";
import { type Project } from "@/lib/projectsStore";

export default function Projects() {
  // Start from the bundled list for instant paint, then refresh with the live
  // list saved from the admin dashboard.
  const [projects, setProjects] = useState<Project[]>(projectsData as Project[]);

  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) setProjects(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const sorted = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured)
  );

  return (
    <section
      id="projects"
      className="relative py-32 max-w-7xl mx-auto px-6 lg:px-10 relative"
    >
      <SectionLabel num="02" label="Projects" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="absolute top-48 md:top-46 left-6 md:left-10">
          <div className="absolute border w-36 md:w-60 h-10 md:h-20 border-primary rounded-full" />
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1] max-w-2xl">
          Selected work, shipped to{" "}
          <span className="text-primary italic">production.</span>
        </h2>
        <p className="text-muted-foreground max-w-sm">
          A snapshot of recent ML systems — from real-time pipelines to
          generative retrieval.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="group relative p-6 rounded-2xl bg-surface border border-border hover:border-primary/60 transition-all duration-300 hover:shadow-[0_0_40px_-15px_var(--color-primary)] flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono-label text-primary">{p.cat}</span>
              <span className="font-mono-label text-muted-foreground">
                {p.featured ? "Featured" : `0${i + 1}`}
              </span>
            </div>

            <div className="relative h-32 rounded-xl bg-background border border-border/50 mb-6 overflow-hidden">
              {p.mediaUrl && p.mediaType === "image" ? (
                <Image
                  src={p.mediaUrl}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <>
                  <div className="absolute inset-0 grain opacity-50" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end gap-1 h-20">
                    {Array.from({ length: 18 }).map((_, b) => (
                      <div
                        key={b}
                        className="flex-1 bg-primary/40 group-hover:bg-primary transition-colors rounded-sm"
                        style={{ height: `${20 + ((b * 37 + i * 11) % 80)}%` }}
                      />
                    ))}
                  </div>
                  <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-primary animate-pulse" />
                </>
              )}
            </div>

            <h3 className="font-display text-2xl font-bold leading-tight">
              {p.title}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
              {p.desc}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] px-2 py-1 rounded-md bg-background border border-border text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary font-medium group/link"
                >
                  View Project
                  <span className="transition-transform group-hover/link:translate-x-1">
                    →
                  </span>
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              )}
              {!p.url && !p.github && (
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm text-primary font-medium group/link"
                >
                  View Project
                  <span className="transition-transform group-hover/link:translate-x-1">
                    →
                  </span>
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}