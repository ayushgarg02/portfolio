export default function Branding() {
  return (
    <section id="branding" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-8">Personal Brand</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md">
          <h3 className="text-lg font-semibold text-white">Current Focus</h3>
          <p className="mt-2 text-slate-300">Building scalable developer tools for cloud-native applications and growing the Digital Foundation for Kids initiative.</p>

          <h3 className="mt-4 text-lg font-semibold text-white">What I'm Learning</h3>
          <p className="mt-2 text-slate-300">Cloud security patterns, distributed tracing, TypeScript advanced patterns, and product-led growth strategies.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md">
          <h3 className="text-lg font-semibold text-white">Tech Stack</h3>
          <p className="mt-2 text-slate-300">React, Next.js, Node.js, TypeScript, MongoDB, PostgreSQL, AWS, Docker, Vercel</p>

          <h3 className="mt-4 text-lg font-semibold text-white">Goals for 2026</h3>
          <ul className="mt-2 list-inside list-disc text-slate-300">
            <li>Lead engineering of a product-focused startup</li>
            <li>Reach 10k users for Digital Foundation curriculum</li>
            <li>Publish technical essays on scalable cloud architecture</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white">My Journey Timeline</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">2019</p>
            <p className="mt-1 text-sm text-slate-300">Started building web apps as personal projects.</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">2022</p>
            <p className="mt-1 text-sm text-slate-300">Delivered cloud-first projects and took internships.</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">2024–25</p>
            <p className="mt-1 text-sm text-slate-300">Focused on SaaS platforms and Digital Foundation for Kids.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-200">AWS Certified</span>
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-200">MongoDB Certified</span>
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-200">Next.js · TypeScript</span>
      </div>
    </section>
  );
}
