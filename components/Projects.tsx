export default function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-8">Featured Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Cloud Security Monitoring System",
            tech: ["AWS", "Lambda", "S3", "Python"],
            highlights: [
              "Real-time ingestion of CloudTrail events",
              "Anomaly detection pipeline for file movement",
              "Alerting with SNS and Slack integration",
            ],
            github: "https://github.com/ayushgarg/cloud-security-monitor",
            live: "#contact",
          },
          {
            title: "Restaurant POS System",
            tech: ["React", "Node.js", "MongoDB", ],
            highlights: [
              "Order management and kitchen display",
              "Offline-first mode and sync",
              "Integrated payments and receipts"
            ],
            github: "https://github.com/ayushgarg/restaurant-pos",
            live: "#contact",
          },
          {
            title: "Digital Foundation for Kids",
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
            highlights: [
              "Interactive learning modules",
              "Progress tracking and gamification",
              "Teacher dashboard and classroom tools"
            ],
            github: "https://github.com/ayushgarg/digital-foundation-kids",
            live: "#contact",
          },
        ].map((p) => (
          <article key={p.title} className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md">
            <h3 className="text-xl font-semibold text-white">{p.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{p.highlights[0]}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                  {t}
                </span>
              ))}
            </div>

            <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-slate-300">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View source code for ${p.title}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                Source Code
              </a>
              <a
                href={p.live}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                Request Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}