"use client";

import Link from "next/link";

export default function Sidebar({ locale }: { locale: string }) {
  return (
    <aside data-testid="sidebar">
      <ul>
        <li>
          <Link href={`/${locale}/docs/v1/introduction`}>Introduction</Link>
        </li>
        <li>
          <Link href={`/${locale}/docs/v1/getting-started`}>Getting Started</Link>
        </li>
      </ul>
    </aside>
  );
}
