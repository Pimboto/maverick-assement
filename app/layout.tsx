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
      <body className="min-h-screen bg-background text-foreground antialiased flex flex-col">
        {/* All client-side context providers (Apollo, theme, etc.) live in <Providers />. */}
        <Providers>
          <nav className="border-b p-4 shadow-sm bg-background/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center px-4">
              <a href="/" className="font-bold text-xl hover:opacity-80 transition-opacity">
                  App
              </a>
              <div className="flex gap-4">
                <a href="/" className="font-medium hover:text-primary transition-colors">Home</a>
                <a href="/favorites" className="font-medium text-pink-500 hover:text-pink-600 transition-colors"> Favorites</a>
              </div>
            </div>
          </nav>
          <div className="flex-1">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
