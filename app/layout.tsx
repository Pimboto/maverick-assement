import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Rick and Morty Explorer",
  description: "Browse the multiverse — powered by the Rick and Morty GraphQL API.",
};

// Runs before React hydrates, so the correct theme is applied on first paint.
// Reads the persisted choice from localStorage and falls back to the OS preference.
const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
      }
    } catch (_) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // `suppressHydrationWarning` is recommended when using client-side theme toggles.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* All client-side context providers (Apollo, theme, etc.) live in <Providers />. */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
