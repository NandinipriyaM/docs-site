"use client";

import { useRouter, usePathname } from "next/navigation";

export default function VersionSelector() {
  const router = useRouter();
  const pathname = usePathname(); 
  const changeVersion = (v: string) => {
    const parts = pathname.split("/");
    parts[3] = v; 
    router.push(parts.join("/"));
  };

  return (
    <select
      data-testid="version-selector"
      defaultValue="v1"
      onChange={(e) => changeVersion(e.target.value)}
    >
      <option value="v1">v1</option>
      <option value="v2">v2</option>
      <option value="v3">v3</option>
    </select>
  );
}
