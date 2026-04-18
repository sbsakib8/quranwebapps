const API_BASE = "https://api.alquran.cloud/v1";

export interface SurahBase {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | any;
}

export interface AyahTranslation {
  arabic: string;
  translation: string;
  numberInSurah: number;
  juz: number;
}

/** Fetch list of all 114 Surahs */
export async function getAllSurahs(): Promise<SurahBase[]> {
  const res = await fetch(`${API_BASE}/surah`);
  if (!res.ok) throw new Error("Failed to fetch surahs");
  const data = await res.json();
  return data.data;
}

/** Fetch Ayahs for a specific Surah (both Arabic and English translation) */
export async function getSurahAyahs(surahNumber: number | string): Promise<{ surah: SurahBase; ayahs: AyahTranslation[] }> {
  // We fetch quran-uthmani for arabic and en.asad for english
  const res = await fetch(`${API_BASE}/surah/${surahNumber}/editions/quran-uthmani,en.asad`);
  if (!res.ok) throw new Error("Failed to fetch surah details");
  const data = await res.json();
  
  const arabicEdition = data.data[0];
  const englishEdition = data.data[1];

  const ayahs: AyahTranslation[] = arabicEdition.ayahs.map((arabicAyah: Ayah, index: number) => {
    return {
      arabic: arabicAyah.text,
      translation: englishEdition.ayahs[index].text,
      numberInSurah: arabicAyah.numberInSurah,
      juz: arabicAyah.juz,
    };
  });

  return {
    surah: arabicEdition as SurahBase,
    ayahs,
  };
}

/** Search API (Returns matching English Ayahs) */
export async function searchAyahs(query: string) {
  // We search across en.asad edition
  const res = await fetch(`${API_BASE}/search/${encodeURIComponent(query)}/all/en.asad`);
  if (!res.ok) throw new Error("Failed to search");
  const data = await res.json();
  return data.data;
}
