import { AyahTranslation } from "@/services/api/quranApi";
import { useSettings } from "@/hooks/useSettings";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Copy, Bookmark, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function AyahCard({ ayah, surahNumber }: { ayah: AyahTranslation; surahNumber: number }) {
  const { settings, isLoaded } = useSettings();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = `${ayah.arabic}\n\n${ayah.translation}\n\n- Quran ${surahNumber}:${ayah.numberInSurah}`;
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  
  if (!isLoaded) return null;

  const bookmarked = isBookmarked(surahNumber, ayah.numberInSurah);

  return (
    <div className="group py-8 border-b border-border last:border-0 relative">
      <div className="flex flex-col gap-6">
        {/* Top actions & number */}
        <div className="flex items-center justify-between w-full">
          <span className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-secondary/50 text-muted-foreground text-sm font-medium">
            {ayah.numberInSurah}
          </span>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition"
              title="Copy Ayah"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={() => toggleBookmark(surahNumber, ayah.numberInSurah)}
              className={cn(
                "p-2 rounded-full transition",
                bookmarked ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
              title={bookmarked ? "Remove Bookmark" : "Bookmark Ayah"}
            >
              <Bookmark className="w-4 h-4" fill={bookmarked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-8 w-full">
          <div 
            className="arabic-text text-right px-4 lg:px-12 text-foreground font-medium"
            style={{ 
              fontFamily: `"${settings.arabicFont}", serif`, 
              fontSize: `${settings.arabicFontSize}px`,
              lineHeight: 2 
            }}
          >
            {ayah.arabic}
          </div>

          {settings.showTranslation && (
            <div 
              className="text-left px-4 lg:px-12 text-muted-foreground leading-relaxed"
              style={{ fontSize: `${settings.translationFontSize}px` }}
            >
              {ayah.translation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
