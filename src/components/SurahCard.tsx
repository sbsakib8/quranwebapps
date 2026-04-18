import Link from "next/link";
import { SurahBase } from "@/services/api/quranApi";

export default function SurahCard({ surah }: { surah: SurahBase }) {
  return (
    <Link href={`/surah/${surah.number}`} className="group relative">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
      <div className="relative flex items-center justify-between p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all shadow-sm group-hover:shadow-md">
        <div className="flex items-center space-x-5">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-foreground group-hover:bg-primary group-hover:text-background transition-colors">
            <div className="absolute inset-2 border border-current rounded-full opacity-30 transform group-hover:rotate-45 transition-transform duration-500"></div>
            <span className="font-semibold text-sm">{surah.number}</span>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {surah.englishName}
            </h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">{surah.englishNameTranslation}</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold font-serif text-foreground arabic-text mb-1" style={{ fontFamily: '"Amiri", serif' }}>
            {surah.name.replace("سُورَةُ ", "")}
          </div>
          <p className="text-xs text-muted-foreground">{surah.numberOfAyahs} Ayahs</p>
        </div>
      </div>
    </Link>
  );
}
