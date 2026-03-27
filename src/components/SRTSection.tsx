import { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface SRTSectionProps {
  srt: string;
  topic: string;
}

export function SRTSection({ srt, topic }: SRTSectionProps) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(srt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([srt], { type: 'text/srt' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.replace(/\s+/g, '_').toLowerCase()}_subtitles.srt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const lines = srt.split('\n');
  const blockCount = srt.split('\n\n').filter(Boolean).length;

  const stats = [
    { label: t.srt_stat_blocks, value: blockCount   },
    { label: t.srt_stat_lines,  value: lines.length },
    { label: t.srt_stat_format, value: 'SRT v1'     },
  ];

  const instructions = [
    { platform: t.srt_youtube_label, step: t.srt_youtube_step },
    { platform: t.srt_tiktok_label,  step: t.srt_tiktok_step  },
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-zinc-900/60 rounded-xl p-3 border border-zinc-800 text-center">
            <div className="text-xl font-bold text-violet-400">{stat.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {instructions.map((item) => (
          <div key={item.platform} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-3">
            <div className="font-semibold text-white text-sm mb-1">{item.platform}</div>
            <div className="text-zinc-500 text-xs">{item.step}</div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-sm text-white transition-all"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copied ? t.copied_btn : t.srt_copy}
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm text-white font-medium transition-all shadow-lg shadow-violet-500/25"
        >
          <Download className="w-4 h-4" />
          {t.srt_download}
        </button>
      </div>

      {/* Preview */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
          {t.srt_preview_label}
        </span>
        <div className="bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-800 bg-zinc-900">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="text-zinc-600 text-xs font-mono ml-2">subtitles.srt</span>
          </div>
          <div className="p-4 overflow-y-auto max-h-80">
            <pre className="text-zinc-400 text-xs font-mono leading-relaxed whitespace-pre">
              {srt.split('\n').slice(0, 60).join('\n')}
              {srt.split('\n').length > 60 ? t.srt_more_lines : ''}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
