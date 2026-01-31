"use client";

import { useState } from "react";
import FlexSearch from "flexsearch";
import Link from "next/link";

const index = new FlexSearch.Index({ tokenize: "forward" });

const docs = [
  { id: 1, title: "Introduction", path: "/en/docs/v1/introduction" },
  { id: 2, title: "Getting Started", path: "/en/docs/v1/getting-started" },
];

docs.forEach((doc) => index.add(doc.id, doc.title));

export default function Search() {
  const [results, setResults] = useState<number[]>([]);

  const onSearch = (q: string) => {
    setResults(index.search(q) as number[]);
  };

  return (
    <div data-testid="search">
      <input placeholder="Search" onChange={(e) => onSearch(e.target.value)} />
      <ul>
        {results.map((id) => {
          const doc = docs.find((d) => d.id === id)!;
          return (
            <li key={id}>
              <Link href={doc.path}>{doc.title}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
