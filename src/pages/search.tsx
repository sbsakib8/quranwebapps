import { searchAyahs } from "@/services/api/quranApi";
import Layout from "@/components/Layout";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSettings } from "@/hooks/useSettings";

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const { settings, isLoaded } = useSettings();

  useEffect(() => {
    if (q && typeof q === "string") {
      setQuery(q);
      performSearch(q);
    }
  }, [q]);

  // Basic debounce implementation
  useEffect(() => {
    const handler = setTimeout(() => {
      if (query !== q && query.length > 2) {
        // Automatically sync URL
        router.replace(`/search?q=${encodeURIComponent(query)}`, undefined, { shallow: true });
        performSearch(query);
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [query]);

  const performSearch = async (searchStr: string) => {
    if (!searchStr.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setIsLoading(true);
    setHasSearched(true);
    try {
      const data = await searchAyahs(searchStr);
      setResults(data.matches || []);
    } catch (e) {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      performSearch(query);
    }
  };

  return (
    <Layout title={q ? `Search results for "${q}"` : "Search the Quran"}>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">Search</h1>
          <p className="text-muted-foreground">Find ayahs by English translation.</p>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <SearchIcon className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="e.g. mercy, patience, prayer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground shadow-sm transition-all"
            autoFocus
          />
        </form>

        <div className="space-y-6">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground space-y-4">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p>Searching...</p>
            </div>
          )}

          {!isLoading && hasSearched && results.length === 0 && (
            <div className="text-center py-12 bg-card border border-border rounded-xl">
              <p className="text-muted-foreground">No matches found for "{query}".</p>
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground mb-4">
                Found {results.length} results
              </div>
              {results.map((match: any) => (
                <div key={`${match.surah.number}-${match.numberInSurah}`} className="bg-card border border-border rounded-xl p-6 shadow-sm hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <Link
                      href={`/surah/${match.surah.number}`}
                      className="font-semibold text-primary hover:underline"
                    >
                      {match.surah.englishName} ({match.surah.number}:{match.numberInSurah})
                    </Link>
                    <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                      Ayah {match.numberInSurah}
                    </span>
                  </div>
                  <div 
                    className="text-foreground leading-relaxed" 
                    style={{ fontSize: isLoaded ? `${settings.translationFontSize}px` : "16px" }}
                  >
                    {/* AlQuran cloud returns match.text with the translation */}
                    {match.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
