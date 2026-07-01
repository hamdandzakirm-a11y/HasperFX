import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Check, Sparkles } from 'lucide-react';

interface ThemeSwitcherProps {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}

export default function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const themes = [
    {
      id: 'midnight',
      name: 'Midnight Slate',
      description: 'Classic Dark Tech Blue',
      colors: { bg: '#0B0F19', card: '#161B26', accent: '#3B82F6' },
    },
    {
      id: 'oled',
      name: 'OLED Black',
      description: 'Pure Dark Premium Contrast',
      colors: { bg: '#020204', card: '#0A0C13', accent: '#2563EB' },
    },
    {
      id: 'emerald',
      name: 'Emerald Profit',
      description: 'Forest Greens of Success',
      colors: { bg: '#030805', card: '#09130E', accent: '#10B981' },
    },
    {
      id: 'amethyst',
      name: 'Royal Amethyst',
      description: 'Obsidian & Gold Royalty',
      colors: { bg: '#07060B', card: '#100E19', accent: '#8B5CF6' },
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Popover Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="mb-4 bg-brand-card/95 backdrop-blur-md border border-slate-800 p-4 rounded-2xl shadow-2xl w-72 text-left box-glow-blue"
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider font-mono text-slate-300 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-amber-400 animate-pulse" />
                Sistem Background Theme
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onThemeChange(t.id);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                    currentTheme === t.id
                      ? 'bg-brand-card-light/80 border-blue-500/50 shadow-md'
                      : 'border-transparent hover:bg-brand-card-light/40 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {/* Theme Visual Swatch */}
                    <div className="flex -space-x-1 border border-slate-700/50 rounded-full p-0.5 bg-slate-900">
                      <span
                        className="h-3.5 w-3.5 rounded-full inline-block"
                        style={{ backgroundColor: t.colors.bg }}
                      ></span>
                      <span
                        className="h-3.5 w-3.5 rounded-full inline-block"
                        style={{ backgroundColor: t.colors.card }}
                      ></span>
                      <span
                        className="h-3.5 w-3.5 rounded-full inline-block"
                        style={{ backgroundColor: t.colors.accent }}
                      ></span>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-white font-sans">{t.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{t.description}</p>
                    </div>
                  </div>

                  {currentTheme === t.id && (
                    <motion.div
                      layoutId="activeThemeCheck"
                      className="bg-blue-600/20 p-1 rounded-full border border-blue-500/30"
                    >
                      <Check className="h-3.5 w-3.5 text-blue-400" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Toggle Trigger */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-lg shadow-blue-600/30 border border-blue-400/20 cursor-pointer flex items-center justify-center relative group"
        aria-label="Change Theme"
      >
        <Palette className="h-5 w-5 text-white" />
        <span className="absolute right-16 bg-brand-card border border-slate-800 text-xs font-mono text-slate-300 py-1.5 px-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Ganti Background Website
        </span>
      </motion.button>
    </div>
  );
}
