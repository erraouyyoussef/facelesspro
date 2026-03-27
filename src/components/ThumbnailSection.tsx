import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface ThumbnailSectionProps {
  thumbnails: {
    concept: string;
    prompt: string;
    style: string;
  }[];
}

const conceptColors = [
  { bg: 'from-red-950/60 to-orange-950/60', border: 'border-red-800/50',  accent: 'text-red-400',  badge: 'bg-red-500/20 text-red-300 border-red-700'    },
  { bg: 'from-zinc-950 to-zinc-900',         border: 'border-zinc-700',    accent: 'text-zinc-400', badge: 'bg-zinc-700/50 text-zinc-300 border-zinc-600'  },
  { bg: 'from-amber-950/60 to-yellow-950/60',border: 'border-amber-800/50',accent: 'text-amber-400',badge: 'bg-amber-500/20 text-amber-300 border-amber-700'},
];

function CopyButton({ text }: { text: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all border border-zinc-700"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {copied ? t.copied_btn : t.thumb_copy_prompt}
    </button>
  );
}

export function ThumbnailSection({ thumbnails }: ThumbnailSectionProps) {
  const { t } = useLang();

  return (
    <div className="space-y-4">
      <p className="text-zinc-500 text-sm">
        {t.thumb_intro.split('Midjourney v6').map((part, i) =>
          i === 0 ? (
            <span key={i}>
              {part}
              <span className="text-white font-medium">Midjourney v6</span>
            </span>
          ) : part.split('DALL-E 3').map((p2, j) =>
              j === 0 ? (
                <span key={j}>
                  {p2}
                  <span className="text-white font-medium">DALL-E 3</span>
                </span>
              ) : p2.split('Adobe Firefly').map((p3, k) =>
                  k === 0 ? (
                    <span key={k}>
                      {p3}
                      <span className="text-white font-medium">Adobe Firefly</span>
                    </span>
                  ) : p3.split('1280×720px').map((p4, m) =>
                      m === 0 ? (
                        <span key={m}>{p4}<span className="text-amber-400">1280×720px</span></span>
                      ) : (
                        <span key={m}>{p4}</span>
                      )
                    )
                )
            )
        )}
      </p>

      <div className="grid grid-cols-1 gap-4">
        {thumbnails.map((thumb, i) => {
          const colors = conceptColors[i] || conceptColors[0];
          const conceptLabel = t.thumb_concept.replace('{n}', String(i + 1));
          return (
            <div
              key={i}
              className={`rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} overflow-hidden`}
            >
              {/* Thumbnail Preview Mockup */}
              <div className="relative h-40 bg-zinc-950/80 border-b border-zinc-800/60 flex items-center justify-center overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 10px,
                      rgba(255,255,255,0.03) 10px,
                      rgba(255,255,255,0.03) 20px
                    )`,
                  }}
                />
                <div className="text-center z-10 px-6">
                  <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${colors.accent}`}>
                    {conceptLabel}
                  </div>
                  <div className="text-2xl font-black text-white leading-tight drop-shadow-xl">
                    {thumb.concept}
                  </div>
                  <div className="text-xs text-zinc-500 mt-2">{t.thumb_size_hint}</div>
                </div>
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold border ${colors.badge}`}>
                  #{i + 1}
                </div>
              </div>

              <div className="p-4 space-y-3">
                {/* AI Prompt */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold uppercase tracking-widest ${colors.accent}`}>
                      {t.thumb_ai_prompt_label}
                    </span>
                    <CopyButton text={thumb.prompt} />
                  </div>
                  <div className="bg-zinc-950/60 rounded-xl p-3 border border-zinc-800/60">
                    <p className="text-zinc-300 text-xs leading-relaxed">{thumb.prompt}</p>
                  </div>
                </div>

                {/* Text Style */}
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    {t.thumb_text_label}
                  </span>
                  <div className="bg-zinc-950/60 rounded-xl p-3 border border-zinc-800/60">
                    <p className="text-zinc-400 text-xs leading-relaxed italic">{thumb.style}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tools */}
      <div className="bg-zinc-900/40 rounded-xl border border-zinc-800 p-4">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3">
          {t.thumb_tools_title}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { name: 'Canva',             use: 'Text overlays'    },
            { name: 'Midjourney',        use: 'AI backgrounds'   },
            { name: 'Photoshop',         use: 'Pro compositing'  },
            { name: 'ThumbnailTest.com', use: 'CTR preview'      },
          ].map((tool) => (
            <div key={tool.name} className="bg-zinc-900 rounded-lg p-2.5 text-center border border-zinc-800">
              <div className="font-semibold text-white text-xs">{tool.name}</div>
              <div className="text-zinc-600 text-xs">{tool.use}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
