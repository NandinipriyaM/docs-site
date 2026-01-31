// // // // // "use client";
// // // // // import { useState } from "react";

// // // // // export default function ThemeSwitcher({ label }: any) {
// // // // //   const [dark, setDark] = useState(false);

// // // // //   return (
// // // // //     <button
// // // // //       data-testid="theme-switcher"
// // // // //       onClick={() => {
// // // // //         document.body.classList.toggle("dark");
// // // // //         setDark(!dark);
// // // // //       }}
// // // // //     >
// // // // //       {label}: {dark ? "Dark" : "Light"}
// // // // //     </button>
// // // // //   );
// // // // // }
// // // // "use client";

// // // // import { useEffect, useState } from "react";

// // // // export default function ThemeSwitcher() {
// // // //   const [theme, setTheme] = useState<"light" | "dark">("light");

// // // //   useEffect(() => {
// // // //     document.documentElement.setAttribute("data-theme", theme);
// // // //   }, [theme]);

// // // //   return (
// // // //     <button
// // // //       data-testid="theme-switcher"
// // // //       onClick={() => setTheme(theme === "light" ? "dark" : "light")}
// // // //     >
// // // //       Theme: {theme}
// // // //     </button>
// // // //   );
// // // // }
// // // "use client";
// // // import { useEffect, useState } from "react";

// // // export default function ThemeSwitcher() {
// // //   const [theme, setTheme] = useState<"light" | "dark">("light");

// // //   useEffect(() => {
// // //     const root = document.documentElement;
// // //     if (theme === "dark") {
// // //       root.classList.add("dark");
// // //     } else {
// // //       root.classList.remove("dark");
// // //     }
// // //   }, [theme]);

// // //   return (
// // //     <button
// // //       data-testid="theme-switcher"
// // //       onClick={() => setTheme(theme === "light" ? "dark" : "light")}
// // //       style={{ border: "1px solid #ccc", padding: "4px 8px" }}
// // //     >
// // //       {theme === "light" ? "🌙 Dark" : "☀️ Light"}
// // //     </button>
// // //   );
// // // }
// // "use client";
// // import { useEffect, useState } from "react";

// // export default function ThemeSwitcher({ label }: { label: string }) {
// //   const [theme, setTheme] = useState<"light" | "dark">("light");

// //   useEffect(() => {
// //     const root = document.documentElement;
// //     root.setAttribute("data-theme", theme);
// //   }, [theme]);

// //   return (
// //     <button
// //       data-testid="theme-switcher"
// //       onClick={() => setTheme(theme === "light" ? "dark" : "light")}
// //       className="border px-2 py-1"
// //     >
// //       {label}: {theme === "light" ? "🌙 Dark" : "☀️ Light"}
// //     </button>
// //   );
// // }
// "use client";

// import { useEffect, useState } from "react";

// type Props = {
//   label: string;
// };

// export default function ThemeSwitcher({ label }: Props) {
//   const [theme, setTheme] = useState<"light" | "dark">("light");

//   // Apply theme to the root <html> element
//   useEffect(() => {
//     const root = document.documentElement;
//     root.setAttribute("data-theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === "light" ? "dark" : "light"));
//   };

//   return (
//     <button
//       onClick={toggleTheme}
//       data-testid="theme-switcher"
//       className="border px-3 py-1 rounded"
//     >
//       {label}: {theme === "light" ? "Dark" : "Light"}
//     </button>
//   );
// }
// components/ThemeSwitcher.tsx
"use client";
import { useEffect, useState } from "react";

export default function ThemeSwitcher({ label }: { label: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} className="border px-3 py-1 rounded dark:text-white">
      {label}: {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}