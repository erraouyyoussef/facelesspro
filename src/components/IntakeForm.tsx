import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Video, Clock, Palette, Mic, ChevronRight } from 'lucide-react';
import type { VideoConfig, Platform, VideoLength, NicheStyle, Tone } from '../types';
import { useLang } from '../i18n/LanguageContext';

interface IntakeFormProps {
  onSubmit: (config: VideoConfig) => void;
  isGenerating: boolean;
}

const platforms: Platform[] = ['YouTube', 'TikTok', 'Shorts'];
const lengths: VideoLength[] = ['1min', '3min', '8-10min'];
const niches: NicheStyle[] = [
  'Stoicism', 'True Crime', 'Finance', 'Top 10',
  'Horror', 'Motivation', 'History', 'Science',
  'Self-Improvement', 'Mystery',
];
const tones: Tone[] = ['Cinematic', 'Conversational', 'Dark', 'Energetic'];

const platformIcons: Record<Platform, string> = {
  YouTube: '▶',
  TikTok: '♪',
  Shorts: '⚡',
};

const toneColors: Record<Tone, string> = {
  Cinematic:     'from-blue-900 to-indigo-900 border-blue-500',
  Conversational:'from-amber-900 to-orange-900 border-amber-500',
  Dark:          'from-red-950 to-zinc-900 border-red-800',
  Energetic:     'from-emerald-900 to-cyan-900 border-emerald-500',
};

const nicheEmojis: Record<NicheStyle, string> = {
  Stoicism:          '🏛️',
  'True Crime':      '🔍',
  Finance:           '💰',
  'Top 10':          '🏆',
  Horror:            '👁️',
  Motivation:        '🔥',
  History:           '📜',
  Science:           '🔬',
  'Self-Improvement':'⚡',
  Mystery:           '🌀',
};

// Translated niche labels per language
const nicheLabels: Record<string, Partial<Record<NicheStyle, string>>> = {
  fr: {
    Stoicism:          'Stoïcisme',
    'True Crime':      'Crime Réel',
    Finance:           'Finance',
    'Top 10':          'Top 10',
    Horror:            'Horreur',
    Motivation:        'Motivation',
    History:           'Histoire',
    Science:           'Science',
    'Self-Improvement':'Développement Personnel',
    Mystery:           'Mystère',
  },
  ar: {
    Stoicism:          'الرواقية',
    'True Crime':      'جرائم حقيقية',
    Finance:           'مالية',
    'Top 10':          'أفضل 10',
    Horror:            'رعب',
    Motivation:        'تحفيز',
    History:           'تاريخ',
    Science:           'علوم',
    'Self-Improvement':'تطوير الذات',
    Mystery:           'غموض',
  },
};

// Translated tone labels
const toneLabels: Record<string, Partial<Record<Tone, string>>> = {
  fr: {
    Cinematic:     'Cinématique',
    Conversational:'Conversationnel',
    Dark:          'Sombre',
    Energetic:     'Énergique',
  },
  ar: {
    Cinematic:     'سينمائي',
    Conversational:'محادثة',
    Dark:          'داكن',
    Energetic:     'نشيط',
  },
};

export function IntakeForm({ onSubmit, isGenerating }: IntakeFormProps) {
  const { t, language, isRTL } = useLang();
  const [config, setConfig] = useState<Partial<VideoConfig>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const isComplete =
    config.topic &&
    config.topic.trim().length > 3 &&
    config.platform &&
    config.length &&
    config.niche &&
    config.tone;

  const handleSubmit = () => {
    if (isComplete) onSubmit(config as VideoConfig);
  };

  const getLengthLabels = (l: VideoLength) => {
    const map: Record<VideoLength, { main: string; sub: string }> = {
      '1min':   { main: t.length_1min_main,   sub: t.length_1min_sub   },
      '3min':   { main: t.length_3min_main,   sub: t.length_3min_sub   },
      '8-10min':{ main: t.length_810min_main, sub: t.length_810min_sub },
    };
    return map[l];
  };

  const getToneDesc = (tone: Tone): string => {
    const map: Record<Tone, string> = {
      Cinematic:     t.tone_cinematic_desc,
      Conversational:t.tone_conversational_desc,
      Dark:          t.tone_dark_desc,
      Energetic:     t.tone_energetic_desc,
    };
    return map[tone];
  };

  const getNicheLabel = (n: NicheStyle): string => {
    if (language !== 'en' && nicheLabels[language]?.[n]) {
      return nicheLabels[language][n]!;
    }
    return n;
  };

  const getToneLabel = (tone: Tone): string => {
    if (language !== 'en' && toneLabels[language]?.[tone]) {
      return toneLabels[language][tone]!;
    }
    return tone;
  };

  return (
    <div className="space-y-8">

      {/* ── Topic Input ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-3"
      >
        <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300 uppercase tracking-widest">
          <Video className="w-4 h-4 text-violet-400" />
          {t.field_topic_label}
        </label>
        <div
          className={`relative rounded-xl border transition-all duration-300 ${
            focusedField === 'topic'
              ? 'border-violet-500 shadow-lg shadow-violet-500/20'
              : 'border-zinc-700'
          } bg-zinc-900/80`}
        >
          <input
            type="text"
            placeholder={t.field_topic_placeholder}
            value={config.topic || ''}
            onChange={(e) => setConfig({ ...config, topic: e.target.value })}
            onFocus={() => setFocusedField('topic')}
            onBlur={() => setFocusedField(null)}
            dir={isRTL ? 'rtl' : 'ltr'}
            className={`w-full bg-transparent px-5 py-4 text-white placeholder-zinc-600 outline-none text-base ${isRTL ? 'text-right' : ''}`}
          />
          {config.topic && config.topic.length > 3 && (
            <div className={`absolute ${isRTL ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2`}>
              <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
            </div>
          )}
        </div>
      </motion.div>

      {/* ── Platform ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-3"
      >
        <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300 uppercase tracking-widest">
          <Mic className="w-4 h-4 text-violet-400" />
          {t.field_platform_label}
        </label>
        <div className="grid grid-cols-3 gap-3">
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => setConfig({ ...config, platform: p })}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 font-medium ${
                config.platform === p
                  ? 'border-violet-500 bg-violet-500/20 text-white shadow-lg shadow-violet-500/25'
                  : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
              }`}
            >
              <span className="text-2xl">{platformIcons[p]}</span>
              <span className="text-sm">{p}</span>
              {config.platform === p && (
                <motion.div
                  layoutId="platform-indicator"
                  className="absolute inset-0 rounded-xl border-2 border-violet-400"
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Video Length ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300 uppercase tracking-widest">
          <Clock className="w-4 h-4 text-violet-400" />
          {t.field_length_label}
        </label>
        <div className="grid grid-cols-3 gap-3">
          {lengths.map((l) => {
            const labels = getLengthLabels(l);
            return (
              <button
                key={l}
                onClick={() => setConfig({ ...config, length: l })}
                className={`relative flex flex-col items-center gap-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                  config.length === l
                    ? 'border-violet-500 bg-violet-500/20 text-white shadow-lg shadow-violet-500/25'
                    : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                }`}
              >
                <span className="text-base font-bold">{labels.main}</span>
                <span className="text-xs opacity-70">{labels.sub}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* ── Niche Style ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="space-y-3"
      >
        <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300 uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-violet-400" />
          {t.field_niche_label}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {niches.map((n) => (
            <button
              key={n}
              onClick={() => setConfig({ ...config, niche: n })}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                config.niche === n
                  ? 'border-violet-500 bg-violet-500/20 text-white'
                  : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
              }`}
            >
              <span>{nicheEmojis[n]}</span>
              <span className="truncate">{getNicheLabel(n)}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Tone ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300 uppercase tracking-widest">
          <Palette className="w-4 h-4 text-violet-400" />
          {t.field_tone_label}
        </label>
        <div className="grid grid-cols-2 gap-3">
          {tones.map((tone) => (
            <button
              key={tone}
              onClick={() => setConfig({ ...config, tone })}
              className={`flex flex-col gap-1 p-4 rounded-xl border-2 text-left transition-all duration-200 bg-gradient-to-br ${
                config.tone === tone
                  ? toneColors[tone] + ' text-white shadow-lg'
                  : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 from-zinc-900 to-zinc-900'
              }`}
            >
              <span className="font-bold text-base">{getToneLabel(tone)}</span>
              <span className="text-xs opacity-70">{getToneDesc(tone)}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Submit ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <button
          onClick={handleSubmit}
          disabled={!isComplete || isGenerating}
          className={`w-full flex items-center justify-center gap-3 py-5 px-8 rounded-2xl font-bold text-lg transition-all duration-300 ${
            isComplete && !isGenerating
              ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-[0.99]'
              : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              {t.btn_generating}
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              {t.btn_generate}
              <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </>
          )}
        </button>
        {!isComplete && !isGenerating && (
          <p className="text-center text-zinc-600 text-sm mt-3">
            {t.form_incomplete_hint}
          </p>
        )}
      </motion.div>
    </div>
  );
}
