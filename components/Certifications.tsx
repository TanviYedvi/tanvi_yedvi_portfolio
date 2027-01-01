"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, Expand, X } from "lucide-react";
import { certifications } from "@/lib/data";
import { Reveal } from "./Reveal";

type Certificate = (typeof certifications)[number];

export function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  const close = () => dialog.current?.close();

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 0.08} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel transition duration-300 hover:-translate-y-1 hover:border-violet/60 hover:shadow-[0_12px_40px_-12px_rgba(139,92,246,0.45)]">
              {c.image ? (
                <button type="button" onClick={() => setSelected(c)} aria-label={`Open ${c.name} certificate`}
                  className="relative block aspect-[4/3] w-full cursor-zoom-in bg-black">
                  <span className="absolute inset-3">
                    <Image src={c.image.src} alt={`${c.name} certificate from ${c.issuer}`} fill quality={75}
                      sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                      className="object-contain transition duration-300 group-hover:scale-[1.02]" />
                  </span>
                </button>
              ) : (
                <div className="grid aspect-[4/3] place-items-center bg-black text-sm text-mist">Certificate image coming soon</div>
              )}
              <div className="flex flex-1 flex-col border-t border-white/10 p-5">
                <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-mist">{c.issuer}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <p className="flex items-center gap-2 text-sm text-lav"><Award className="size-4" aria-hidden />{c.date}</p>
                  {c.image && (
                    <button type="button" onClick={() => setSelected(c)}
                      className="inline-flex items-center gap-2 rounded-full border border-violet/40 px-4 py-2 text-sm transition hover:bg-violet">
                      <Expand className="size-4" aria-hidden /> View Certificate
                    </button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={selected?.name}
        className="m-auto max-h-[94dvh] w-[min(96vw,75rem)] rounded-2xl border border-violet/40 bg-panel p-0 text-white backdrop:bg-black/90">
        {selected?.image && (
          <div className="p-3 sm:p-5">
            <div className="mb-3 flex items-start justify-between gap-4">
              <p className="font-display font-semibold">{selected.name}</p>
              <button type="button" onClick={close} aria-label="Close certificate" className="rounded-full p-1 hover:bg-violet"><X /></button>
            </div>
            {/* The original file, unmodified */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.image.src} alt={`${selected.name} certificate`} width={selected.image.width} height={selected.image.height}
              className="mx-auto h-auto max-h-[75dvh] w-auto max-w-full" />
            <a href={selected.image.src} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-lav underline">Open original image</a>
          </div>
        )}
      </dialog>
    </>
  );
}
