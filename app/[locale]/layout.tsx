import { loadTranslations } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Sidebar from "@/components/Sidebar";
import VersionSelector from "@/components/VersionSelector";
import Search from "@/components/Search";
import FeedbackWidget from "@/components/FeedbackWidget";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = loadTranslations(locale);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "220px", borderRight: "1px solid #ddd", padding: "1rem" }}>
        <Sidebar locale={locale} />
      </div>

      {/* Main content area */}
      <div style={{ flex: 1 }}>
        {/* Header */}
        <header
          className="flex gap-4 p-4 border-b"
          style={{ display: "flex", gap: "1rem", alignItems: "center" }}
        >
          <LanguageSwitcher locale={locale} label={t.language} />
          <ThemeSwitcher label={t.theme} />
          <VersionSelector />
          <Search />
        </header>

        {/* Page content */}
        <main style={{ padding: "1rem" }}>
          {children}

          {/* Feedback at bottom of every page */}
          <div style={{ marginTop: "2rem" }}>
            <FeedbackWidget />
          </div>
        </main>
      </div>
    </div>
  );
}
