"use client";

import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher({
  locale,
  label,
}: {
  locale: string;
  label: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale; 
    const newPath = segments.join("/");
    router.push(newPath);
  };

  return (
    <div>
      <span className="mr-2">{label}:</span>
      {["en", "es", "fr", "de"].map((lng) => (
        <button
          key={lng}
          onClick={() => switchLanguage(lng)}
          className={`mr-2 ${lng === locale ? "font-bold" : ""}`}
          data-testid={`lang-${lng}`}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
