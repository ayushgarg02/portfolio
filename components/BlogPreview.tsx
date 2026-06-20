import Link from "next/link";
import { getAllPosts } from "../lib/posts";

export default async function BlogPreview() {
  const posts = await getAllPosts();
  const latest = posts.slice(0, 3);

  return (
    <section id="blog-preview" className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold">From the Journal</h2>
        <Link href="/blog" className="text-sky-300">Read all</Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {latest.map((p) => (
          <article key={p.slug} className="rounded-2xl border border-white/10 bg-white/3 p-6">
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{p.description}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
              <div>{p.date}</div>
              <div>•</div>
              <div>{p.readingTime}</div>
            </div>
            <div className="mt-4">
              <Link href={`/blog/${p.slug}`} className="text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300" aria-label={`Read more about ${p.title}`}>
                Read →
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags?.map((t: string) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
