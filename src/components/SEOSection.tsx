import { useState } from 'react';
import { Copy, Check, Star } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface SEOSectionProps {
  seo: {
    titles: string[];
    description: string;
    tags: string[];
    hashtags: string[];
  };
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all border border-zinc-700"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {copied ? t.copied_btn : label || t.copy_btn}
    </button>
  );
}

export function SEOSection({ seo }: SEOSectionProps) {
  const { t } = useLang();
  const [selectedTitle, setSelectedTitle] = useState(0);

  return (
    <div className="space-y-6">
      {/* Title Options */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
            {t.seo_titles_label}
          </span>
          <CopyButton text={seo.titles[selectedTitle]} label={t.seo_copy_selected} />
        </div>
        <div className="space-y-2">
          {seo.titles.map((title, i) => (
            <button
              key={i}
              onClick={() => setSelectedTitle(i)}
              className={`w-full text-left flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all duration-150 group ${
                selectedTitle === i
                  ? 'border-amber-500/60 bg-amber-950/30 text-white'
                  : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
              }`}
            >
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                  selectedTitle === i
                    ? 'border-amber-500 bg-amber-500 text-black'
                    : 'border-zinc-700 text-zinc-600'
                }`}
              >
                {i + 1}
              </div>
              <span className="text-sm font-medium leading-snug flex-1">{title}</span>
              {i === 0 && (
                <span className="flex items-center gap-1 text-xs text-amber-400 flex-shrink-0">
                  <Star className="w-3 h-3 fill-amber-400" /> {t.seo_best_performer}
                </span>
              )}
            </button>
          ))}
        </div>
        <p className="text-zinc-600 text-xs">{t.seo_ab_tip}</p>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-sky-400 uppercase tracking-widest">
            {t.seo_description_label}
          </span>
          <CopyButton text={seo.description} label={t.seo_copy_description} />
        </div>
        <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-4">
          <pre className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">
            {seo.description}
          </pre>
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">
            {t.seo_tags_label}
          </span>
          <CopyButton text={seo.tags.join(', ')} label={t.seo_copy_tags} />
        </div>
        <div className="flex flex-wrap gap-2">
          {seo.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-violet-500/10 border border-violet-500/30 text-violet-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hashtags */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-pink-400 uppercase tracking-widest">
            {t.seo_hashtags_label}
          </span>
          <CopyButton text={seo.hashtags.join(' ')} label={t.seo_copy_hashtags} />
        </div>
        <div className="flex flex-wrap gap-2">
          {seo.hashtags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-pink-500/10 border border-pink-500/30 text-pink-300 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
