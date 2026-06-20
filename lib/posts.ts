import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

const POSTS_PATH = path.join(process.cwd(), "content", "blog");

export async function getAllPosts() {
  const files = fs.readdirSync(POSTS_PATH).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_PATH, file), "utf-8");
    const { data, content } = matter(raw);
    const rt = readingTime(content);
    const excerpt = content.replace(/\n+/g, " ").slice(0, 160) + (content.length > 160 ? "…" : "");

    return {
      title: data.title,
      slug: data.slug,
      date: data.date,
      tags: data.tags || [],
      description: data.description || excerpt,
      readingTime: rt.text,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(POSTS_PATH, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  const contentHtml = processed.toString();
  const readStats = readingTime(content);

  return {
    title: data.title,
    date: data.date,
    tags: data.tags || [],
    description: data.description || "",
    contentHtml,
    readingTime: readStats.text,
  };
}
