import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export async function getDocData(
  version: string,
  locale: string,
  slug: string
) {
  const filePath = path.join(
    process.cwd(),
    "_docs",
    version,
    locale,
    `${slug}.md`
  );

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { content, data } = matter(raw);

  // convert markdown to HTML
  const html = marked.parse(content);

  // very simple headings extraction for TOC
  const headings: { id: string; text: string; level: number }[] = [];
  const headingRegex = /^(#{1,6})\s+(.*)$/gm;
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2];
    const id = text.toLowerCase().replace(/\s+/g, "-");
    headings.push({ id, text, level });
  }

  return {
    title: data.title || slug,
    content: html,
    headings,
  };
}
