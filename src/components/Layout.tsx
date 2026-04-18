import Head from "next/head";
import Link from "next/link";
import { BookOpenText, Search, Settings2, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import SidebarSettings from "./SidebarSettings";

export default function Layout({ children, title = "Quran Web App" }: { children: React.ReactNode; title?: string }) {
  const { theme, setTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
        <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-sm">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 text-primary">
              <BookOpenText className="w-8 h-8" />
              <span className="font-bold text-xl hidden sm:inline-block">The Noble Quran</span>
            </Link>


            <div className="flex items-center space-x-4">
              <Link href="/search" className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition relative group">
                <Search className="w-5 h-5" />
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Search</span>
              </Link>

              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition relative group"
                aria-label="Toggle dark mode"
              >
                {mounted && theme === "dark" ? <Sun className="w-5 h-5" /> : mounted ? <Moon className="w-5 h-5" /> : <div className="w-5 h-5" />}
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Theme</span>
              </button>

              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition relative group"
                aria-label="Open settings"
              >
                <Settings2 className="w-5 h-5" />
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">Settings</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>

        <footer className="border-t py-6 md:py-0 bg-card">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4">
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              Built using Next.js and Tailwind CSS. Data provided by <a href="https://alquran.cloud/api" target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">AlQuran Cloud API</a>.
            </p>
          </div>
        </footer>

        <SidebarSettings isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      </div>
    </>
  );
}
