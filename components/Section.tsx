import { Reveal } from "./Reveal";

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <p className="text-sm font-medium text-violet">{eyebrow}</p>
        <h2 className="mt-2 mb-10 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

export const card = "rounded-2xl border border-white/10 bg-panel/80 p-6 transition-colors hover:border-violet/50";
export const chip = "rounded-full border border-violet/25 bg-violet/10 px-3 py-1 text-xs text-lav";
