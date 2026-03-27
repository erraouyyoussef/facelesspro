import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Copy, Check, Film, Search, Sparkles, Type, Mic } from 'lucide-react';
import type { SceneBlock } from '../types';
import { useLang } from '../i18n/LanguageContext';

interface ScriptSectionProps {
  scenes: SceneBlock[];
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all duration-150 border border-zinc-700"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {label || (copied ? t.copied_btn : t.copy_btn)}
    </button>
  );
}

function SceneCard({ scene, index }: { scene: SceneBlock; index: number }) {
  const { t } = useLang();
  const [open, setOpen] = useState(index === 0);

  const fullText = [
    scene.script,
    '',
    `📹 STOCK: ${scene.stockQuery}`,
    `🎨 AI PROMPT: ${scene.aiPrompt}`,
    `💬 TEXT OVERLAY: ${scene.textOverlay}`,
    `🎙️ VOICE NOTE: ${scene.voiceNote}`,
  ].join('\n');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-zinc-800/40 transition-colors group"
      >
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-400 font-bold text-sm font-mono">
            {String(scene.id).padStart(2, '0')}
          </div>
          <div className="text-left">
            <div className="font-semibold text-white text-base">{scene.title}</div>
            <div className="text-xs text-zinc-500 font-mono">{scene.timestamp}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton text={fullText} label={t.script_copy_scene} />
          <ChevronDown
            className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Content */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-4 border-t border-zinc-800 pt-4">
              {/* Script */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold text-violet-400 uppercase tracking-widest">
                    <Mic className="w-3.5 h-3.5" /> {t.label_script}
                  </span>
                  <CopyButton text={scene.script} />
                </div>
                <div className="bg-zinc-950/80 rounded-xl p-4 border border-zinc-800">
                  <p className="text-zinc-200 text-sm leading-relaxed whitespace-pre-line font-light">
                    {scene.script}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Stock Query */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                      <Search className="w-3.5 h-3.5" /> {t.label_stock}
                    </span>
                    <CopyButton text={scene.stockQuery} />
                  </div>
                  <div className="bg-emerald-950/30 rounded-xl p-3 border border-emerald-900/40">
                    <p className="text-emerald-300 text-sm font-mono leading-relaxed">
                      "{scene.stockQuery}"
                    </p>
                  </div>
                </div>

                {/* Text Overlay */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest">
                      <Type className="w-3.5 h-3.5" /> {t.label_text_overlay}
                    </span>
                    <CopyButton text={scene.textOverlay} />
                  </div>
                  <div className="bg-amber-950/30 rounded-xl p-3 border border-amber-900/40">
                    <p className="text-amber-300 text-sm leading-relaxed">{scene.textOverlay}</p>
                  </div>
                </div>

                {/* AI Image Prompt */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-pink-400 uppercase tracking-widest">
                      <Sparkles className="w-3.5 h-3.5" /> {t.label_ai_prompt}
                    </span>
                    <CopyButton text={scene.aiPrompt} />
                  </div>
                  <div className="bg-pink-950/30 rounded-xl p-3 border border-pink-900/40">
                    <p className="text-pink-300 text-sm leading-relaxed">{scene.aiPrompt}</p>
                  </div>
                </div>

                {/* Voice Note */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-widest">
                      <Film className="w-3.5 h-3.5" /> {t.label_voice_note}
                    </span>
                    <CopyButton text={scene.voiceNote} />
                  </div>
                  <div className="bg-sky-950/30 rounded-xl p-3 border border-sky-900/40">
                    <p className="text-sky-300 text-sm italic leading-relaxed">{scene.voiceNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ScriptSection({ scenes }: ScriptSectionProps) {
  const { t } = useLang();

  const fullScript = scenes
    .map((s) => `[${s.timestamp}] ${s.title}\n${'─'.repeat(50)}\n${s.script}\n`)
    .join('\n');

  const countText = t.script_scenes_count.replace('{n}', String(scenes.length));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-zinc-400 text-sm">{countText}</p>
        <CopyButton text={fullScript} label={t.script_copy_full} />
      </div>
      <div className="space-y-3">
        {scenes.map((scene, i) => (
          <SceneCard key={scene.id} scene={scene} index={i} />
        ))}
      </div>
    </div>
  );
}
