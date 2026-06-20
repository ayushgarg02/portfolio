import { Cloud, Code, Zap, Globe, BookOpen } from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "B.Tech CSE Graduate",
    description: "Passionate about software engineering, cloud computing and modern web development.",
  },
  {
    icon: Cloud,
    title: "AWS Certified",
    description: "AWS Cloud Practitioner & Academy Cloud Foundations certified",
  },
  {
    icon: Code,
    title: "Full Stack Developer",
    description: "Building with React, Next.js, Node.js, Express, and PostgreSQL",
  },
  {
    icon: Zap,
    title: "Real-World Projects",
    description: "Cloud Security Monitoring, Restaurant POS, Digital learning platform",
  },
  {
    icon: BookOpen,
    title: "Continuous Learner",
    description: "MongoDB certifications, serverless architecture, DevOps fundamentals",
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description: "Open to remote roles, international teams, and ambitious challenges",
  },
];

export default function About() {
  return (
    <section id="about" className=" max-w-7xl mx-auto px-6 py-24 space-y-24">
      {/* Intro Section */}
      <div className="w-Full space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">
          About Me
        </p>
        <h1 className="text-5xl font-semibold text-white leading-tight">
          Full Stack Developer & Cloud Enthusiast
        </h1>
        <p className="text-lg text-slate-400 leading-8">
          I'm Ayush Garg, a B.Tech CSE Graduate building scalable web applications and cloud infrastructure. I'm passionate about turning ideas into robust, user-focused products.
        </p>
      </div>

      {/* Who I Am */}
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Who I Am</h2>
          <p className="text-slate-300 leading-7">
            I'm a full-stack developer with a focus on building products that matter. I thrive at the intersection of frontend design and backend architecture, creating seamless experiences that scale.
          </p>
          <p className="text-slate-300 leading-7">
            My toolkit includes React, Next.js, TypeScript for the frontend, and Node.js, Express, MongoDB, and PostgreSQL on the backend. Recently, I've been diving deep into AWS cloud infrastructure and DevOps practices.
          </p>
          <p className="text-slate-300 leading-7">
            I believe in writing clean code, shipping early, and iterating based on real user feedback. Every project is an opportunity to learn something new.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">My Journey</h2>
          <p className="text-slate-300 leading-7">
            I started programming by learning JavaScript and React, building small projects to solve everyday problems. This curiosity evolved into a passion for full-stack development.
          </p>
          <p className="text-slate-300 leading-7">
            Over the past year, I've transitioned from learning tutorials to architecting real applications. I've built production-level systems including a Restaurant POS system, Cloud Security Monitoring platform, and a Digital learning foundation for kids.
          </p>
          <p className="text-slate-300 leading-7">
            My AWS certifications came from hands-on exploration of cloud services, not just theory. Each certification represents actual practice with Lambda, API Gateway, RDS, and CloudWatch in production environments.
          </p>
        </div>
      </div>

      {/* What I'm Building */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">What I'm Building</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
            <h3 className="font-semibold text-white mb-3">Cloud Security Monitoring System</h3>
            <p className="text-slate-400 text-sm">
              Real-time AWS infrastructure monitoring and security alerts. Built with Next.js, Node.js, and AWS services.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
            <h3 className="font-semibold text-white mb-3">Restaurant POS System</h3>
            <p className="text-slate-400 text-sm">
              Full-featured point-of-sale application with real-time inventory and analytics. React frontend, Node backend, MongoDB database.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
            <h3 className="font-semibold text-white mb-3">Digital Foundation for Kids</h3>
            <p className="text-slate-400 text-sm">
              Interactive learning platform teaching computational thinking and digital literacy to young students.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
            <h3 className="font-semibold text-white mb-3">This Portfolio</h3>
            <p className="text-slate-400 text-sm">
              Modern, performant portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Optimized for recruiters and designers.
            </p>
          </div>
        </div>
      </div>

      {/* My Future Vision */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">My Future Vision</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Code className="h-5 w-5 text-sky-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">Software Engineering Excellence</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Become a high-performing engineer at world-class tech companies, working on systems that impact millions.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cloud className="h-5 w-5 text-sky-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">Cloud & DevOps Mastery</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Deepen expertise in cloud architecture, infrastructure-as-code, and scalable systems design.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-sky-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">Product Development</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Build impactful products that solve real problems. Ship fast, iterate based on feedback.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe className="h-5 w-5 text-sky-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-white">International Opportunities</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Work with global teams, contribute to open source, and solve problems at scale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Highlights */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Quick Highlights</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group rounded-[20px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-[0_24px_60px_rgba(56,189,248,0.12)] hover:bg-white/10"
              >
                <div className="h-12 w-12 rounded-lg bg-sky-400/10 flex items-center justify-center mb-4 group-hover:bg-sky-400/20 transition">
                  <Icon className="h-6 w-6 text-sky-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-5">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}