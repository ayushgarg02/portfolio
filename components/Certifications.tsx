interface Certification {
  title: string;
  issuer: string;
  date: string;
  icon: string;
  type?: string;
  details?: string[];
}

const professionalCertifications: Certification[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "October 2025",
    icon: "AWS",
  },
  {
    title: "Full Stack Web Development Certification",
    issuer: "Sheryians Coding School",
    date: "October 2025",
    icon: "SC",
  },
  {
    title: "Full Stack Developer Internship",
    issuer: "AICTE EduSkills",
    date: "January 2025 – March 2025",
    icon: "AI",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "February 2025",
    icon: "AA",
  },
  {
    title: "MongoDB Skill Certifications",
    issuer: "MongoDB",
    date: "July–August 2025",
    icon: "MDB",
    
  },
  {
    title: "Beginner's Guide to DevOps",
    issuer: "Physics Wallah (PW Skills)",
    date: "15 June 2025",
    icon: "PW",
    type: "Certificate of Participation",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-10 max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">
          Certifications & Achievements
        </p>
        <h2 className="text-4xl font-semibold text-white">Certifications & Achievements</h2>
        <p className="text-base leading-7 text-slate-400">
          Professional certifications and training programs that validate my skills in cloud computing, full stack development, databases and DevOps.
        </p>
      </div>

      <div className="space-y-12">
        <div>
          

          <div className="grid gap-6 md:grid-cols-2">
            {professionalCertifications.map((cert) => (
              <article
                key={cert.title}
                className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(56,189,248,0.12)] hover:border-sky-400/30 hover:bg-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950/80 text-sm font-semibold uppercase tracking-[0.24em] text-slate-200 ring-1 ring-white/10 transition duration-300 group-hover:bg-sky-400 group-hover:text-slate-950">
                    {cert.icon}
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-400">{cert.issuer}</p>
                    <h4 className="mt-1 text-xl font-semibold text-white">{cert.title}</h4>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
                  <span>{cert.date}</span>
                  <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                    Verified
                  </span>
                </div>

                {cert.details && (
                  <ul className="mt-5 space-y-2 text-sm text-slate-300">
                    {cert.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-sky-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
