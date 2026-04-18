import { useSettings } from "@/hooks/useSettings";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function SidebarSettings({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { settings, updateSettings, isLoaded } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isLoaded) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-card shadow-2xl transition-transform duration-300 ease-in-out border-l border-border",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card/95 backdrop-blur z-10">
            <h2 className="text-lg font-semibold text-foreground">Reading Settings</h2>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-8 flex-1">
            {/* Font Family Selection */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground">Arabic Font Style</label>
              <div className="grid grid-cols-2 gap-3">
                {["Amiri", "Scheherazade New", "system-ui"].map((font) => (
                  <button
                    key={font}
                    onClick={() => updateSettings({ arabicFont: font })}
                    className={cn(
                      "px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                      settings.arabicFont === font
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50 text-muted-foreground hover:bg-secondary"
                    )}
                    style={{ fontFamily: font !== 'system-ui' ? `"${font}", serif` : 'system-ui' }}
                  >
                    {font === "system-ui" ? "System Default" : font}
                  </button>
                ))}
              </div>
            </div>

            {/* Arabic Font Size */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Arabic Font Size</label>
                <span className="text-xs text-muted-foreground font-mono">{settings.arabicFontSize}px</span>
              </div>
              <input
                type="range"
                min="20"
                max="60"
                step="2"
                value={settings.arabicFontSize}
                onChange={(e) => updateSettings({ arabicFontSize: Number(e.target.value) })}
                className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-center pt-2" style={{ fontFamily: `"${settings.arabicFont}", serif`, fontSize: `${settings.arabicFontSize}px`, direction: 'rtl' }}>
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </div>
            </div>

            {/* Translation Font Size */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Translation Font Size</label>
                <span className="text-xs text-muted-foreground font-mono">{settings.translationFontSize}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="24"
                step="1"
                value={settings.translationFontSize}
                onChange={(e) => updateSettings({ translationFontSize: Number(e.target.value) })}
                className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-center pt-2 text-muted-foreground" style={{ fontSize: `${settings.translationFontSize}px` }}>
                In the name of Allah, the Entirely Merciful, the Especially Merciful.
              </div>
            </div>

            {/* Show/Hide Translation */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-foreground">Show Translation</label>
                <p className="text-xs text-muted-foreground">Display English translation alongside Arabic text.</p>
              </div>
              <button
                onClick={() => updateSettings({ showTranslation: !settings.showTranslation })}
                className={cn(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  settings.showTranslation ? "bg-primary" : "bg-secondary"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200",
                    settings.showTranslation ? "translate-x-6" : "translate-x-1"
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
