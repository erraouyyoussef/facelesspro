import { useState } from 'react';
import { Copy, Check, Mic, Zap, Code2 } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface VoiceoverSectionProps {
  voiceover: {
    tone: string;
    pacing: string;
    ssml: string;
  };
}

export function VoiceoverSection({ voiceover }: VoiceoverSectionProps) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const tips = [
    { icon: '🎙️', title: t.vo_tip_setup_title, tip: t.vo_tip_setup_body },
    { icon: '⚡', title: t.vo_tip_ai_title,    tip: t.vo_tip_ai_body    },
    { icon: '🎚️', title: t.vo_tip_master_title, tip: t.vo_tip_master_body },
  ];

  return (
    <div className="space-y-6">
      {/* Tips row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tips.map((item) => (
          <div key={item.title} className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800">
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
            <div className="text-zinc-500 text-xs leading-relaxed">{item.tip}</div>
          </div>
        ))}
      </div>

      {/* Tone Guide */}
      <div className="space-y-2">
        <span className="flex items-center gap-2 text-xs font-semibold text-violet-400 uppercase tracking-widest">
          <Mic className="w-3.5 h-3.5" /> {t.vo_tone_label}
        </span>
        <div className="bg-violet-950/30 border border-violet-800/40 rounded-xl p-4">
          <p className="text-violet-200 text-sm leading-relaxed">{voiceover.tone}</p>
        </div>
      </div>

      {/* Pacing Guide */}
      <div className="space-y-2">
        <span className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest">
          <Zap className="w-3.5 h-3.5" /> {t.vo_pacing_label}
        </span>
        <div className="bg-amber-950/30 border border-amber-800/40 rounded-xl p-4">
          <p className="text-amber-200 text-sm leading-relaxed">{voiceover.pacing}</p>
        </div>
      </div>

      {/* SSML */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            <Code2 className="w-3.5 h-3.5" /> {t.vo_ssml_label}
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(voiceover.ssml);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all border border-zinc-700"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            {copied ? t.copied_btn : t.vo_ssml_copy}
          </button>
        </div>
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 overflow-x-auto">
          <pre className="text-emerald-400 text-xs font-mono whitespace-pre leading-relaxed">
            {voiceover.ssml}
          </pre>
        </div>
        <p className="text-zinc-600 text-xs">{t.vo_ssml_hint}</p>
      </div>
    </div>
  );
}
