import { useState, useEffect } from "react";

interface Settings {
  arabicFont: string;
  arabicFontSize: number;
  translationFontSize: number;
  showTranslation: boolean;
}

const defaultSettings: Settings = {
  arabicFont: "Amiri",
  arabicFontSize: 32,
  translationFontSize: 16,
  showTranslation: true,
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("quran_settings");
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {}
    }
    setIsLoaded(true);
  }, []);

  const updateSettings = (updates: Partial<Settings>) => {
    const newSettings = { ...settings, ...updates };
    setSettings(newSettings);
    localStorage.setItem("quran_settings", JSON.stringify(newSettings));
  };

  return { settings, updateSettings, isLoaded };
}
