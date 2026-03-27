import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  FileText,
  Mic,
  Subtitles,
  Search,
  Image,
  Lightbulb,
  CheckSquare,
  ArrowLeft,
  Sparkles,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { IntakeForm } from './components/IntakeForm';
import { ScriptSection } from './components/ScriptSection';
import { VoiceoverSection } from './components/VoiceoverSection';
import { SRTSection } from './components/SRTSection';
import { SEOSection } from './components/SEOSection';
import { ThumbnailSection } from './components/ThumbnailSection';
import { FollowUpSection } from './components/FollowUpSection';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { generateProductionPack } from './generator';
import type { VideoConfig, ProductionPack } from './types';
import { useLang } from './i18n/LanguageContext';

type TabId = 'script' | 'voiceover' | 'srt' | 'seo' | 'thumbnails' | 'followup';

function Particle({ x, y, size }: { x: string; y: string; size: number }) {
  return (
    <div
      className="absolute rounded-full bg-violet-500/20 blur-xl pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
    />
  );
}

export default function App() {
  const { t, isRTL } = useLang();
  const [pack, setPack] = useState<ProductionPack | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('script');
  const resultRef = useRef<HTMLDivElement>(null);

  const TABS: { id: TabId; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'script',     label: t.tab_script,     icon: <FileText   className="w-4 h-4" />, color: 'text-violet-400' },
    { id: 'voiceover',  label: t.tab_voiceover,  icon: <Mic        className="w-4 h-4" />, color: 'text-sky-400'    },
    { id: 'srt',        label: t.tab_srt,         icon: <Subtitles  className="w-4 h-4" />, color: 'text-emerald-400'},
    { id: 'seo',        label: t.tab_seo,         icon: <Search     className="w-4 h-4" />, color: 'text-amber-400' },
    { id: 'thumbnails', label: t.tab_thumbnails,  icon: <Image      className="w-4 h-4" />, color: 'text-pink-400'  },
    { id: 'followup',   label: t.tab_followup,    icon: <Lightbulb  className="w-4 h-4" />, color: 'text-orange-400'},
  ];

  const handleGenerate = (config: VideoConfig) => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generateProductionPack(config);
      setPack(result);
      setIsGenerating(false);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 1800);
  };

  const handleReset = () => {
    setPack(null);
    setActiveTab('script');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen bg-zinc-950 text-white"
      style={{ fontFamily: isRTL ? "'Cairo', 'Inter', sans-serif" : "'Inter', sans-serif" }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Particle x="10%" y="15%" size={300} />
        <Particle x="75%" y="5%"  size={200} />
        <Particle x="60%" y="60%" size={250} />
        <Particle x="5%"  y="70%" size={180} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.08)_0%,_transparent_60%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-10 pb-20">

        {/* ── Top bar: language switcher ── */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-widest mb-5">
            <Zap className="w-3.5 h-3.5" />
            {t.header_badge}
          </div>
          <h1
            className="text-5xl sm:text-6xl font-black mb-3 tracking-tight"
            style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
          >
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              {t.header_title_faceless}
            </span>
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              {t.header_title_pro}
            </span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            {t.header_subtitle}
          </p>
        </motion.div>

        {/* ── Intake Form ── */}
        <AnimatePresence>
          {!pack && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-zinc-900/60 backdrop-blur-xl rounded-3xl border border-zinc-800 p-6 sm:p-8 shadow-2xl shadow-black/50"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <Film className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2
                    className="font-bold text-white text-lg"
                    style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {t.form_card_title}
                  </h2>
                  <p className="text-zinc-500 text-sm">{t.form_card_subtitle}</p>
                </div>
              </div>
              <IntakeForm onSubmit={handleGenerate} isGenerating={isGenerating} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Generating overlay ── */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div
              key="generating"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 backdrop-blur-md"
            >
              <div className="text-center space-y-5">
                <div className="relative w-20 h-20 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-violet-500/20" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-violet-500 animate-spin" />
                  <div className="absolute inset-2 rounded-full bg-gradient-to-br from-violet-600/20 to-indigo-700/20 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-violet-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">{t.loading_title}</h3>
                  <p className="text-zinc-500 text-sm">{t.loading_subtitle}</p>
                </div>
                <div className="flex items-center justify-center gap-1.5 flex-wrap">
                  {[t.tab_script, t.tab_voiceover, t.tab_srt, t.tab_seo, t.tab_thumbnails].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                      className="px-2 py-1 bg-violet-500/20 border border-violet-500/30 rounded-full text-violet-400 text-xs"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Results ── */}
        <AnimatePresence>
          {pack && !isGenerating && (
            <motion.div
              key="results"
              ref={resultRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Result header */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition-colors"
                    >
                      <ArrowLeft className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                      {t.result_new_video}
                    </button>
                  </div>
                  <h2
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                  >
                    🎬 {pack.config.topic}
                  </h2>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {[pack.config.platform, pack.config.length, pack.config.niche, pack.config.tone].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 border border-zinc-700 text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-sm text-zinc-300 hover:text-white transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.result_start_over}
                </button>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: t.stat_scenes,     value: pack.scenes.length, icon: '🎬' },
                  { label: t.stat_seo_titles, value: 5,                  icon: '📌' },
                  { label: t.stat_thumbnails, value: 3,                  icon: '🖼️' },
                  { label: t.stat_followups,  value: 5,                  icon: '💡' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 text-center"
                  >
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-black text-white">{stat.value}</div>
                    <div className="text-xs text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="bg-zinc-900/60 backdrop-blur-xl rounded-3xl border border-zinc-800 shadow-2xl shadow-black/50 overflow-hidden">
                {/* Tab nav */}
                <div className="flex overflow-x-auto border-b border-zinc-800 scrollbar-none">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex-shrink-0 ${
                        activeTab === tab.id
                          ? `border-violet-500 text-white bg-violet-500/5`
                          : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/40'
                      }`}
                    >
                      <span className={activeTab === tab.id ? tab.color : 'text-zinc-600'}>
                        {tab.icon}
                      </span>
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab content */}
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: isRTL ? -10 : 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRTL ? 10 : -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeTab === 'script' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center">
                              <FileText className="w-4 h-4 text-violet-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.script_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.script_section_subtitle}</p>
                            </div>
                          </div>
                          <ScriptSection scenes={pack.scenes} />
                        </>
                      )}

                      {activeTab === 'voiceover' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
                              <Mic className="w-4 h-4 text-sky-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.vo_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.vo_section_subtitle}</p>
                            </div>
                          </div>
                          <VoiceoverSection voiceover={pack.voiceover} />
                        </>
                      )}

                      {activeTab === 'srt' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                              <Subtitles className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.srt_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.srt_section_subtitle}</p>
                            </div>
                          </div>
                          <SRTSection srt={pack.srt} topic={pack.config.topic} />
                        </>
                      )}

                      {activeTab === 'seo' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                              <Search className="w-4 h-4 text-amber-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.seo_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.seo_section_subtitle}</p>
                            </div>
                          </div>
                          <SEOSection seo={pack.seo} />
                        </>
                      )}

                      {activeTab === 'thumbnails' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center">
                              <Image className="w-4 h-4 text-pink-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.thumb_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.thumb_section_subtitle}</p>
                            </div>
                          </div>
                          <ThumbnailSection thumbnails={pack.thumbnails} />
                        </>
                      )}

                      {activeTab === 'followup' && (
                        <>
                          <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center">
                              <CheckSquare className="w-4 h-4 text-orange-400" />
                            </div>
                            <div>
                              <h3
                                className="font-bold text-white"
                                style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Space Grotesk', sans-serif" }}
                              >
                                {t.followup_section_title}
                              </h3>
                              <p className="text-zinc-500 text-xs">{t.followup_section_subtitle}</p>
                            </div>
                          </div>
                          <FollowUpSection ideas={pack.followUpIdeas} checklist={pack.checklist} />
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="text-center py-4">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-xl shadow-violet-500/25 hover:scale-105"
                >
                  <Sparkles className="w-4 h-4" />
                  {t.result_generate_another}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Footer ── */}
        <div className="text-center mt-16 text-zinc-700 text-xs space-y-1">
          <div>{t.footer_line1}</div>
          <div>{t.footer_line2}</div>
        </div>
      </div>
    </div>
  );
}
