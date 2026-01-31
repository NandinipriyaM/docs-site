export default function TableOfContents({ headings }: { headings: string[] }) {
  return (
    <nav data-testid="table-of-contents">
      <ul>
        {headings.map((h) => (
          <li key={h}>
            <a href={`#${h.replace(/\s+/g, "-")}`}>{h}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
