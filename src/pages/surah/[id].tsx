import { GetStaticProps, GetStaticPaths } from "next";
import { getSurahAyahs, getAllSurahs, SurahBase, AyahTranslation } from "@/services/api/quranApi";
import Layout from "@/components/Layout";
import AyahCard from "@/components/AyahCard";
import { ArrowLeft, ArrowUp } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function SurahPage({ surah, ayahs }: { surah: SurahBase; ayahs: AyahTranslation[] }) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!surah || !ayahs) return <Layout><div className="text-center py-20">Failed to load Surah.</div></Layout>;

  return (
    <Layout title={`Surah ${surah.englishName} - Quran Web App`}>
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Surahs</span>
        </Link>
      </div>

      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary rounded-3xl p-8 md:p-16 mb-12 text-center border border-primary/20 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold arabic-text text-primary" style={{ fontFamily: '"Amiri", serif' }}>
            {surah.name}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            {surah.englishName}
          </h2>
          <p className="text-lg text-muted-foreground uppercase tracking-widest">
            {surah.englishNameTranslation} &bull; {surah.revelationType} &bull; {surah.numberOfAyahs} Ayahs
          </p>
        </div>
      </div>

      {surah.number !== 1 && surah.number !== 9 && (
        <div className="text-center py-12 arabic-text text-4xl text-foreground/80 mb-8" style={{ fontFamily: '"Amiri", serif' }}>
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
      )}

      <div className="space-y-4 max-w-4xl mx-auto bg-card rounded-3xl border border-border p-4 md:p-8 shadow-sm">
        {ayahs.map((ayah) => (
          <AyahCard key={ayah.numberInSurah} ayah={ayah} surahNumber={surah.number} />
        ))}
      </div>

      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-8 right-8 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all z-50",
          showScroll ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
        )}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const surahs = await getAllSurahs();
    const paths = surahs.map((surah) => ({
      params: { id: surah.number.toString() },
    }));
    return { paths, fallback: false };
  } catch (error) {
    return { paths: [], fallback: false };
  }
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  if (!params?.id) return { notFound: true };
  try {
    const { surah, ayahs } = await getSurahAyahs(params.id as string);
    return {
      props: {
        surah,
        ayahs,
      },
    };
  } catch (error) {
    return { notFound: true };
  }
};
