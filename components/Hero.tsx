"use client";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const btn = "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5";
const ghost = `${btn} border border-white/15 hover:border-violet`;

export function Hero({ hasResume }: { hasResume: boolean }) {
  const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } });
  return (
    <div id="top" className="relative flex min-h-[92svh] items-center overflow-hidden">
      <motion.div aria-hidden className="pointer-events-none absolute -top-32 right-[-10rem] size-[34rem] rounded-full bg-violet/25 blur-[120px]"
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }} transition={{ duration: 14, repeat: Infinity }} />
      <motion.div aria-hidden className="pointer-events-none absolute bottom-[-12rem] left-[-8rem] size-[28rem] rounded-full bg-lav/15 blur-[110px]"
        animate={{ x: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-16">
        <motion.p {...up(0)} className="text-lg text-mist">Hello, I&apos;m</motion.p>
        <motion.h1 {...up(0.08)} className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
          <span className="bg-gradient-to-r from-white via-lav to-violet bg-clip-text text-transparent">{profile.name}</span>
        </motion.h1>
        <motion.p {...up(0.16)} className="mt-5 font-display text-xl text-lav sm:text-2xl">{profile.role}</motion.p>
        <motion.p {...up(0.24)} className="mt-4 max-w-xl text-mist">{profile.intro}</motion.p>
        <motion.div {...up(0.32)} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className={`${btn} bg-violet text-white hover:bg-violet/85`}>View Projects <ArrowDown className="size-4" /></a>
          {hasResume && <a href="/resume.pdf" download="Tanvi-Yedvi-Resume.pdf" className={ghost}><Download className="size-4" /> Download Resume</a>}
          <a href={profile.github} target="_blank" rel="noreferrer" className={ghost}><GitHubIcon /> GitHub</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className={ghost}><LinkedInIcon /> LinkedIn</a>}
        </motion.div>
      </div>
    </div>
  );
}
