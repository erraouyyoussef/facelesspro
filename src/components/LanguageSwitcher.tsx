import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';

const LANGUAGES: { code: Language; label: string; nativeLabel: string; flag: string }[] = [
  { code: 'en', label: 'English',  nativeLabel: 'English',  flag: '🇬🇧' },
  { code: 'fr', label: 'Français', nativeLabel: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'Arabic',   nativeLabel: 'العربية',  flag: '🇸🇦' },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language)!;

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 hover:border-zinc-600 transition-all duration-200 text-sm font-medium text-zinc-300 hover:text-white"
        aria-label="Select language"
      >
        <Globe className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline">{current.nativeLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full mt-2 end-0 w-44 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden z-50"
          >
            <div className="p-1.5 space-y-0.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                    language === lang.code
                      ? 'bg-violet-500/20 text-white'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  <span className="text-lg leading-none">{lang.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="font-medium leading-none mb-0.5">{lang.nativeLabel}</div>
                    <div className="text-xs text-zinc-600">{lang.label}</div>
                  </div>
                  {language === lang.code && (
                    <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {/* Language note */}
            <div className="border-t border-zinc-800 px-3 py-2">
              <p className="text-zinc-600 text-xs text-center">
                {t.lang_ar === 'العربية' ? 'اختر اللغة' : language === 'fr' ? 'Choisir la langue' : 'Choose language'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
