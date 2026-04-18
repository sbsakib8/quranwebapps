import { GetStaticProps } from "next";
import { getAllSurahs, SurahBase } from "@/services/api/quranApi";
import Layout from "@/components/Layout";
import SurahCard from "@/components/SurahCard";
import { Search } from "lucide-react";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Home({ surahs }: { surahs: SurahBase[] }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col items-center py-12 md:py-20 text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          The Noble Quran
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Read, study, and learn The Noble Quran. Explore all 114 Surahs and translations.
        </p>

        <form onSubmit={handleSearch} className="w-full max-w-xl relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search by English translation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground shadow-sm transition-all"
          />
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 ml:grid-cols-3 xl:grid-cols-3 gap-6 py-8">
        {surahs.map((surah) => (
          <SurahCard key={surah.number} surah={surah} />
        ))}
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const surahs = await getAllSurahs();
    return {
      props: {
        surahs,
      },
      // Revalidate every day
      revalidate: 86400,
    };
  } catch (error) {
    return { props: { surahs: [] } };
  }
};
