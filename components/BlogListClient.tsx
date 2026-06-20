"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function BlogListClient({ posts }: { posts: any[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((p) => {
      return (
        p.title.toLowerCase().includes(term) ||
        (p.description || "").toLowerCase().includes(term) ||
        (p.tags || []).join(" ").toLowerCase().includes(term)
      );
    });
  }, [q, posts]);

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts, tags, or titles" className="w-full rounded-md border border-white/8 bg-transparent px-3 py-2 text-white outline-none" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <article key={p.slug} className="rounded-2xl border border-white/10 bg-white/3 p-6">
            <h2 className="text-lg font-semibold text-white">{p.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{p.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-xs text-slate-400">{p.date} • {p.readingTime}</div>
              <Link href={`/blog/${p.slug}`} className="text-sky-300">Read →</Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags?.map((t: string) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
