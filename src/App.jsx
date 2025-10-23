import React, { useMemo, useState } from "react";
import { Mail, Moon, Sun, ExternalLink, MapPin, Phone } from "lucide-react";

import { PROFILE, LINKS } from "./data/profile.js";
import { PROJECTS } from "./data/projects.js";
import { EXPERIENCE } from "./data/experience.js";
import { SKILLS } from "./data/skills.js";

export default function PersonalSite() {
  const [dark, setDark] = useState(true);

  const Section = ({ id, title, children }) => (
    <section id={id} className="scroll-mt-24" aria-label={title}>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">{title}</h2>
      {children}
    </section>
  );

  const Card = ({ children }) => (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 shadow-sm p-5 md:p-6 bg-white/70 dark:bg-white/5 backdrop-blur-sm">
      {children}
    </div>
  );

  const chip = "inline-flex items-center rounded-full px-3 py-1 text-xs md:text-sm border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10";

  const navItems = useMemo(
    () => [
      { id: "about", label: "About" },
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
      { id: "skills", label: "Skills" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen text-slate-800 dark:text-slate-100 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* ===== Navbar ===== */}
        <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/50 bg-white/70 dark:bg-slate-900/60 border-b border-black/10 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="h-16 flex items-center justify-between">
              <a href="#home" className="font-semibold tracking-tight text-lg">{PROFILE.name}</a>
              <nav className="hidden md:flex items-center gap-6">
                {navItems.map((n) => (
                  <a key={n.id} href={`#${n.id}`} className="text-sm hover:opacity-80">
                    {n.label}
                  </a>
                ))}
                <a href={PROFILE.resumeUrl} className="text-sm hover:opacity-80" target="_blank" rel="noreferrer">
                  Resume
                </a>
              </nav>
              <button
                onClick={() => setDark((v) => !v)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/10"
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </header>

        {/* ===== Hero ===== */}
        <main id="home" className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="grid md:grid-cols-[1.2fr_.8fr] gap-8 md:gap-10 items-center mb-12 md:mb-16">
            <div>
              <div className="inline-flex items-center gap-2 text-xs md:text-sm px-3 py-1 rounded-full border border-black/10 dark:border-white/15 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Open to opportunities</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                {PROFILE.role}
              </h1>
              <p className="text-sm md:text-base mt-4 max-w-2xl opacity-90">
                {PROFILE.blurb}
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                {LINKS.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/15 px-3 py-2 text-sm bg-white/70 dark:bg-white/10 hover:translate-y-[-1px] transition"
                  >
                    <Icon size={16} /> {label}
                    <ExternalLink size={14} className="opacity-70" />
                  </a>
                ))}
              </div>
            </div>

            <Card>
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} avatar`}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover border border-black/10 dark:border-white/10"
                />
                <div>
                  <h3 className="text-xl font-semibold">{PROFILE.name}</h3>
                  <div className="flex items-center gap-2 text-sm opacity-90 mt-1">
                    <MapPin size={16} /> {PROFILE.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm opacity-90 mt-1">
                    <Phone size={16} /> {PROFILE.phone}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center rounded-xl px-4 py-2 border border-black/10 dark:border-white/15 bg-black text-white dark:bg-white dark:text-slate-900 text-sm"
                >
                  <Mail size={16} className="mr-2" /> Email me
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-xl px-4 py-2 border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/10 text-sm"
                >
                  Download resume
                </a>
              </div>
            </Card>
          </div>

          {/* ===== About ===== */}
          <Section id="about" title="About">
            <Card>
              <p className="leading-relaxed">
                I’m a developer who enjoys turning ideas into clean, usable software. I care about
                fast feedback loops, great DX, and shipping. In my free time I experiment with embedded UIs,
                cycling route tools, and lightweight ML models.
              </p>
            </Card>
          </Section>

          {/* ===== Projects ===== */}
          <div className="h-10" />
          <Section id="projects" title="Projects">
            <div className="grid md:grid-cols-3 gap-5">
              {PROJECTS.map((p) => (
                <Card key={p.title}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                    <span className={chip}>{p.year}</span>
                  </div>
                  <p className="mt-2 text-sm opacity-90">{p.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className={chip}>{t}</span>
                    ))}
                  </div>
                  <div className="mt-4">
                    <a href={p.link} className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
                      View project <ExternalLink size={14} />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* ===== Experience ===== */}
          <div className="h-10" />
          <Section id="experience" title="Experience">
            <div className="grid md:grid-cols-2 gap-5">
              {EXPERIENCE.map((e) => (
                <Card key={e.company + e.role}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold leading-snug">{e.role}</h3>
                    <span className="text-sm opacity-75">{e.period}</span>
                  </div>
                  <div className="opacity-80 text-sm">{e.company}</div>
                  <ul className="list-disc pl-5 mt-3 space-y-1 text-sm">
                    {e.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Section>

          {/* ===== Skills ===== */}
          <div className="h-10" />
          <Section id="skills" title="Skills">
            <div className="grid md:grid-cols-3 gap-5">
              {SKILLS.map((s) => (
                <Card key={s.group}>
                  <h3 className="text-base font-semibold mb-2">{s.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <span key={it} className={chip}>{it}</span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* ===== Contact ===== */}
          <div className="h-10" />
          <Section id="contact" title="Contact">
            <Card>
              <p className="text-sm opacity-90">
                Prefer email? Reach me at <a className="underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
                For quick chats, connect on LinkedIn.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thanks! This demo form doesn't send yet — replace with your backend or Formspree.");
                }}
                className="mt-4 grid md:grid-cols-2 gap-3"
              >
                <input placeholder="Your name" className="rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/10 px-3 py-2" />
                <input placeholder="Email" type="email" className="rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/10 px-3 py-2" />
                <textarea placeholder="Message" className="md:col-span-2 rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/10 px-3 py-2 min-h-[120px]" />
                <button className="rounded-xl px-4 py-2 bg-black text-white dark:bg-white dark:text-slate-900 text-sm w-fit">
                  Send message
                </button>
              </form>
            </Card>
          </Section>

          {/* ===== Footer ===== */}
          <footer className="mt-16 md:mt-20 py-10 text-sm opacity-75">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</div>
              <div className="flex items-center gap-4">
                {LINKS.map(({ label, icon: Icon, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
                    <Icon size={16} />
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
