"use client";

import { motion } from "framer-motion";

const techCategories = [
  {
    title: "Frontend",
    skills: [
      { title: "React", logo: "/skills/react.svg", level: "Advanced" },
      { title: "Next.js", logo: "/skills/nextjs.svg", level: "Advanced" },
      { title: "TypeScript", logo: "/skills/typescript.svg", level: "Advanced" },
      { title: "Tailwind CSS", logo: "/skills/tailwind.svg", level: "Advanced" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { title: "Node.js", logo: "/skills/nodejs.svg", level: "Advanced" },
      { title: "Express.js", logo: "/skills/express.svg", level: "Intermediate" },
    ],
  },
  {
    title: "Database",
    skills: [
      { title: "MongoDB", logo: "/skills/mongodb.svg", level: "Advanced" },
      { title: "PostgreSQL", logo: "/skills/postgresql.svg", level: "Intermediate" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { title: "AWS", logo: "/skills/aws.svg", level: "Intermediate" },
      { title: "Docker", logo: "/skills/docker.svg", level: "Intermediate" },
      { title: "Git", logo: "/skills/git.svg", level: "Advanced" },
      { title: "GitHub", logo: "/skills/github.svg", level: "Advanced" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-10 max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">Tech Stack</p>
        <h2 className="text-4xl font-semibold text-white">Developer Technology Stack</h2>
        <p className="text-base leading-7 text-slate-400">
          Technologies I use to build scalable web applications and cloud solutions.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {techCategories.map((category) => (
          <div key={category.title} className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.15)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                {category.skills.length} tools
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <div key={skill.title} className="group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm leading-none text-slate-200 transition duration-200 hover:scale-[1.02] hover:border-sky-400/40 hover:bg-white/15 hover:shadow-[0_14px_35px_rgba(56,189,248,0.12)]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 transition duration-200 group-hover:border-sky-400">
                    <img src={skill.logo} alt={`${skill.title} logo`} className="h-4 w-4 object-contain" />
                  </div>
                  <span>{skill.title}</span>
                  <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 hidden -translate-x-1/2 rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-xs text-slate-200 shadow-lg group-hover:block">
                    {skill.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
