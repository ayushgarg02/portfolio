import { getPostBySlug, getAllPosts } from "../../../lib/posts";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) return <div className="p-12">Not found</div>;

  const all = await getAllPosts();
  const related = all.filter((p) => p.slug !== params.slug && p.tags?.some((t: string) => post.tags.includes(t))).slice(0, 3);

  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <article>
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <div className="mt-2 text-sm text-slate-400">{post.date} • {post.readingTime}</div>
        <div className="prose prose-invert mt-8" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>

      {related.length > 0 && (
        <aside className="mt-14">
          <h3 className="text-xl font-semibold">Related posts</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <article key={r.slug} className="rounded-2xl border border-white/10 bg-white/3 p-4">
                <h4 className="text-sm font-semibold text-white">{r.title}</h4>
                <p className="mt-2 text-xs text-slate-300">{r.description}</p>
                <div className="mt-2 text-xs text-slate-400">{r.date} • {r.readingTime}</div>
                <div className="mt-3">
                  <a href={`/blog/${r.slug}`} className="text-sky-300">Read →</a>
                </div>
              </article>
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}
