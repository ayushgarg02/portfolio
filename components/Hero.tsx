"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import ProfileImage from "./ProfileImage";

//const badges = ["React", "Next.js", "AWS", "TypeScript", "MERN", "Vercel"];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden px-6 pt-8 pb-32 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[720px] xl:h-[820px]">
        <div className="absolute left-[10%] top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl animate-blob" />
        <div className="absolute right-[5%] top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute left-[25%] top-56 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl animate-blob animation-delay-4000" />
        <div className="absolute inset-x-0 top-[45%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-sky-300 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
              AWS Certified • Next.js • TypeScript
            </div>

            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ayush Garg
              <span className="block bg-gradient-to-r from-sky-300 via-white to-violet-300 bg-clip-text text-transparent">
                Product-focused <br />Full Stack Developer
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              I build premium web platforms with Next.js, React, Node.js and AWS, combining fast interfaces, scalable architecture, and polished product experiences.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                //"inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/15 transition hover:bg-slate-100"
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Resume
                <Download className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                Contact Me
              </a>
            </div>

           
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <div className="rounded-[2.25rem] p-4">
              <div className="rounded-full border border-white/10 bg-white/3 p-1 backdrop-blur-md">
                <ProfileImage />
              </div>
            </div>

            <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/60 ring-1 ring-white/5 backdrop-blur-xl">
              <div className="rounded-[1.25rem] bg-slate-900/80 p-4 ring-1 ring-white/5">
                <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Featured work</p>
                <h2 className="mt-4 text-2xl font-semibold text-white">Designing modern SaaS experiences.</h2>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  End-to-end product development for startups, including UI systems, API architecture, and cloud deployment.
                </p>

                <div className="mt-6 grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-3">
                    <p className="font-semibold text-white">Stable performance</p>
                    <p className="mt-2 text-slate-400">High-throughput apps with serverless APIs and optimized caching.</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-3">
                    <p className="font-semibold text-white">Polished UI</p>
                    <p className="mt-2 text-slate-400">Interfaces built with pixel-level attention, motion, and accessibility.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}