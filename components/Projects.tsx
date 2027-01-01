"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, BrainCircuit, ExternalLink, Globe } from "lucide-react";
import { projects, repoUrl, type Category, type Project } from "@/lib/projects";
import { GitHubIcon } from "./Icons";
import { chip } from "./Section";

const filters = ["All", "AI & ML", "Data Analytics", "Web & APIs"] as const;
const icons: Record<Category, typeof Globe> = { "AI & ML": BrainCircuit, "Data Analytics": BarChart3, "Web & APIs": Globe };

function ProjectCard({ p }: { p: Project }) {
  const Icon = icons[p.category];
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} whileHover={{ y: -6 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel transition-colors hover:border-violet/60">
      <div className="relative aspect-video bg-gradient-to-br from-violet/30 via-panel to-ink">
        {p.image
          ? <Image src={p.image} alt={`${p.name} dashboard screenshot`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-contain" />
          : <Icon className="absolute inset-0 m-auto size-14 text-lav/70" strokeWidth={1.25} aria-hidden />}
        {p.featured && <span className="absolute top-3 left-3 rounded-full bg-violet px-3 py-1 text-xs font-medium">Featured</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{p.name}</h3>
        <p className="mt-2 text-sm text-mist">{p.description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-mist marker:text-violet">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
        <div className="mt-auto flex gap-5 pt-6 text-sm font-medium">
          <a href={repoUrl(p.repo)} target="_blank" rel="noreferrer" aria-label={`${p.name} code on GitHub`} className="inline-flex items-center gap-2 hover:text-lav"><GitHubIcon /> Code</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`} className="inline-flex items-center gap-2 text-lav hover:text-white"><ExternalLink className="size-4" /> Live demo</a>}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-sm transition ${filter === f ? "border-violet bg-violet text-white" : "border-white/15 text-mist hover:text-white"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">{shown.map((p) => <ProjectCard key={p.repo} p={p} />)}</AnimatePresence>
      </div>
    </>
  );
}
