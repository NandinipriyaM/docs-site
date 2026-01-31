import fs from "fs";
import path from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";

export const revalidate = 60;
export const runtime = "nodejs";

type Props = {
  params: Promise<{
    locale: string;
    version: string;
    slug: string;
  }>;
};

export default async function DocPage({ params }: Props) {
  const { locale, version, slug } = await params;

  if (!locale || !version || !slug) {
    return (
      <article data-testid="doc-content">
        <h1>Invalid route parameters</h1>
        <pre>{JSON.stringify({ locale, version, slug }, null, 2)}</pre>
      </article>
    );
  }

  const filePath = path.join(
    process.cwd(),
    "_docs",
    version,
    locale,
    `${slug}.md`
  );

  if (!fs.existsSync(filePath)) {
    return (
      <article data-testid="doc-content">
        <h1>Document not found</h1>
        <p>Tried to read: {filePath}</p>
      </article>
    );
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { content } = matter(fileContent);

  return (
    <article className="prose max-w-none" data-testid="doc-content">
      <ReactMarkdown>{content}</ReactMarkdown>
    </article>
  );
}