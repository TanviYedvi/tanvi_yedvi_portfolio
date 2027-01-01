import fs from "node:fs";
import path from "node:path";
import { Award, Briefcase, GraduationCap, Mail } from "lucide-react";
import { certifications, experience, profile, schooling, skills } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Motion, Reveal } from "@/components/Reveal";
import { card, chip, Section } from "@/components/Section";

export default function Home() {
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  const formKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
  // The form appears once the Web3Forms key is set.
  const links = ["About", "Skills", "Projects", "Experience", "Education",
    ...(certifications.length ? ["Certifications"] : []), "Contact"];
  const link = "flex items-center gap-3 break-all hover:text-lav";

  return (
    <Motion>
      <Navbar links={links} />
      <main>
        <Hero hasResume={hasResume} />

        <Section id="about" eyebrow="About" title="Learning by building">
          <Reveal className="max-w-3xl space-y-4 text-lg text-mist">
            <p>I am studying {profile.degree} at {profile.college}, graduating in {profile.graduation}.</p>
            <p>My interests are artificial intelligence, machine learning and Generative AI. My work includes a retrieval-augmented teaching assistant, classification and recommendation apps, and analytics dashboards.</p>
            <p>I currently work as an AI/ML Intern at {experience[0].company}</p>
          </Reveal>
        </Section>

        <Section id="skills" eyebrow="Skills" title="Tools I work with">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className={card}>
                <h3 className="mb-4 font-display text-lg font-semibold">{s.title}</h3>
                <ul className="flex flex-wrap gap-2">{s.items.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="What I have built"><Projects /></Section>

        <Section id="experience" eyebrow="Experience" title="Where I work">
          {experience.map((e) => (
            <Reveal key={e.company} className={card}>
              <Briefcase className="mb-4 text-violet" aria-hidden />
              <h3 className="font-display text-xl font-semibold">{e.title}, {e.company}</h3>
              <p className="text-sm text-lav">{e.period}</p>
              <p className="mt-4">{e.summary}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-mist marker:text-violet">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <ul className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </Section>

        <Section id="education" eyebrow="Education" title="Academics">
          <Reveal className={card}>
            <GraduationCap className="mb-4 text-violet" aria-hidden />
            <h3 className="font-display text-xl font-semibold">{profile.degree}</h3>
            <p className="mt-1 text-mist">{profile.college}</p>
            <p className="mt-4 text-lav">Graduating {profile.graduation} · CGPA {profile.cgpa}</p>
          </Reveal>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {schooling.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className={card}>
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-mist">{s.school}</p>
                <p className="mt-3 text-sm text-lav">{s.board} · {s.year}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {certifications.length > 0 && (
          <Section id="certifications" eyebrow="Certifications" title="Courses and credentials">
            <div className="grid gap-5 sm:grid-cols-2">
              {certifications.map((c) => (
                <Reveal key={c.name} className={card}>
                  <Award className="mb-3 text-violet" aria-hidden />
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-mist">{c.issuer}{c.year && ` · ${c.year}`}</p>
                  {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-lav underline">View certificate</a>}
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <Section id="contact" eyebrow="Contact" title="Get in touch">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal className="space-y-4 text-mist">
              <p>I am happy to hear about AI/ML and Generative AI opportunities.</p>
              {profile.email && <a href={`mailto:${profile.email}`} className={link}><Mail className="size-4" />{profile.email}</a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}><LinkedInIcon />LinkedIn</a>}
              <a href={profile.github} target="_blank" rel="noreferrer" className={link}><GitHubIcon />github.com/TanviYedvi</a>
            </Reveal>
            {formKey && <Reveal className={card}><ContactForm accessKey={formKey} /></Reveal>}
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-mist">© {new Date().getFullYear()} {profile.name}</footer>
    </Motion>
  );
}
