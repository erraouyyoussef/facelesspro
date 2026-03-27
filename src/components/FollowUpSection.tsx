import { useState } from 'react';
import { Copy, Check, Lightbulb, TrendingUp } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface FollowUpSectionProps {
  ideas: string[];
  checklist: { category: string; items: string[] }[];
}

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
      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all border border-zinc-700"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {copied ? t.copied_btn : t.copy_btn}
    </button>
  );
}

export function FollowUpSection({ ideas, checklist }: FollowUpSectionProps) {
  const { t } = useLang();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const totalItems = checklist.reduce((sum, cat) => sum + cat.items.length, 0);
  const completedItems = checkedItems.size;
  const progress = Math.round((completedItems / totalItems) * 100);

  const doneCountText = t.checklist_done_count
    .replace('{done}', String(completedItems))
    .replace('{total}', String(totalItems));

  return (
    <div className="space-y-8">
      {/* Follow-up Ideas */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
            {t.followup_ideas_label}
          </span>
        </div>
        <div className="space-y-2">
          {ideas.map((idea, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 group hover:border-zinc-600 transition-all"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <span className="text-zinc-200 text-sm font-medium flex-1">{idea}</span>
              <CopyButton text={idea} />
            </div>
          ))}
        </div>
        <p className="text-zinc-600 text-xs">{t.followup_playlist_tip}</p>
      </div>

      {/* Production Checklist */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            {t.checklist_label}
          </span>
          <div className="flex items-center gap-3">
            <div className="text-xs text-zinc-500">{doneCountText}</div>
            <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-xs font-bold text-emerald-400">{progress}%</div>
          </div>
        </div>

        <div className="space-y-4">
          {checklist.map((category) => (
            <div key={category.category} className="space-y-2">
              <h4 className="font-semibold text-white text-sm">{category.category}</h4>
              <div className="space-y-1.5">
                {category.items.map((item) => {
                  const key = `${category.category}:${item}`;
                  const checked = checkedItems.has(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggleItem(key)}
                      className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-all duration-150 ${
                        checked
                          ? 'border-emerald-800/50 bg-emerald-950/30'
                          : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-600'
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                          checked ? 'border-emerald-500 bg-emerald-500' : 'border-zinc-600'
                        }`}
                      >
                        {checked && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>
                      <span
                        className={`text-sm leading-relaxed transition-colors ${
                          checked ? 'text-zinc-500 line-through' : 'text-zinc-300'
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {completedItems === totalItems && totalItems > 0 && (
          <div className="text-center py-4 rounded-xl bg-emerald-950/50 border border-emerald-800/50">
            <div className="text-2xl mb-1">{t.checklist_all_done}</div>
            <div className="text-emerald-400 font-bold text-sm">{t.checklist_all_done_sub}</div>
          </div>
        )}
      </div>
    </div>
  );
}
