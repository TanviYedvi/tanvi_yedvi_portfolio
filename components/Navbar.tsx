"use client";
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar({ links }: { links: string[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const items = links.map((l) => (
    <li key={l}>
      <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
        className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:text-white ${active === l.toLowerCase() ? "text-lav" : "text-mist"}`}>
        {l}
      </a>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg font-semibold">Tanvi<span className="text-violet">.</span></a>
        <ul className="hidden gap-1 lg:flex">{items}</ul>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <ul className="border-t border-white/10 px-5 py-3 lg:hidden">{items}</ul>}
      <motion.div className="h-px origin-left bg-violet" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
