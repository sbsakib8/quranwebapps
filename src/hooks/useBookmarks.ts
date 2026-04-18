import { useState, useEffect } from "react";

export interface Bookmark {
  surahNumber: number;
  ayahNumberInSurah: number;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("quran_bookmarks");
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const toggleBookmark = (surahNumber: number, ayahNumberInSurah: number) => {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.surahNumber === surahNumber && b.ayahNumberInSurah === ayahNumberInSurah);
      let newBookmarks;
      if (exists) {
        newBookmarks = prev.filter((b) => !(b.surahNumber === surahNumber && b.ayahNumberInSurah === ayahNumberInSurah));
      } else {
        newBookmarks = [...prev, { surahNumber, ayahNumberInSurah }];
      }
      localStorage.setItem("quran_bookmarks", JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  };

  const isBookmarked = (surahNumber: number, ayahNumberInSurah: number) => {
    return bookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumberInSurah === ayahNumberInSurah);
  };

  return { bookmarks, toggleBookmark, isBookmarked };
}
