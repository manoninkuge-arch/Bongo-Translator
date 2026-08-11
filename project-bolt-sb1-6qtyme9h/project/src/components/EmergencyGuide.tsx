import { useState } from 'react';
import {
  Stethoscope, Pill, AlertTriangle, Building2, Activity, MapPin, Plane, Car, TrainFront, Landmark,
  Utensils, Droplets, Receipt, Salad, Flame, Siren, Shield, Compass, AlertOctagon, Languages,
  Users, Volume2, WifiOff, type LucideIcon,
} from 'lucide-react';
import { CATEGORIES, PHRASES, translatePhrase } from '@/data/phrases';
import { getLanguage } from '@/data/languages';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useI18n } from '@/i18n/context';
import { type StringKey } from '@/i18n/strings';

const ICONS: Record<string, LucideIcon> = {
  Stethoscope, Pill, AlertTriangle, Building2, Activity, MapPin, Plane, Car, TrainFront, Landmark,
  Utensils, Droplets, Receipt, Salad, Flame, Siren, Shield, Compass, AlertOctagon, Languages, Users,
};

const COLOR_MAP: Record<string, { bg: string; text: string; border: string; active: string }> = {
  red: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', active: 'bg-red-500 text-white' },
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', active: 'bg-blue-500 text-white' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', active: 'bg-amber-500 text-white' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', active: 'bg-emerald-500 text-white' },
};

interface Props {
  target: string;
}

export default function EmergencyGuide({ target }: Props) {
  const { t } = useI18n();
  const [activeCat, setActiveCat] = useState<string>('medical');
  const synth = useSpeechSynthesis();
  const tgtLang = getLanguage(target);

  const filtered = PHRASES.filter((p) => p.category === activeCat);

  return (
    <div className="flex h-full flex-col">
      {/* Offline banner */}
      <div className="flex items-center justify-center gap-2 bg-emerald-500/10 py-1.5 text-[10px] font-semibold text-emerald-400">
        <WifiOff className="h-3 w-3" /> {t('offlineReady')} · {tgtLang.flag} {tgtLang.name}
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3" style={{ scrollbarWidth: 'none' }}>
        {CATEGORIES.map((cat) => {
          const c = COLOR_MAP[cat.color];
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-2xl border px-4 py-2 text-sm font-semibold transition ${active ? `${c.active} border-transparent` : `${c.bg} ${c.text} ${c.border} hover:bg-white/10`}`}
            >
              {t(cat.labelKey as StringKey)}
            </button>
          );
        })}
      </div>

      {/* Phrase cards */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="space-y-2.5">
          {filtered.map((phrase) => {
            const Icon = ICONS[phrase.icon] || AlertOctagon;
            const translated = translatePhrase(phrase, target);
            const isPlaying = synth.speakingId === phrase.id;
            return (
              <div
                key={phrase.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-400" dir="auto">{phrase.swahili}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{phrase.english}</p>
                    <p className="mt-1 text-base font-bold text-white" dir={tgtLang.rtl ? 'rtl' : 'ltr'}>{translated}</p>
                  </div>
                  <button
                    onClick={() => synth.speak(translated, tgtLang.bcp47, phrase.id)}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-90 ${isPlaying ? 'bg-cyan-400 text-slate-900' : 'bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'}`}
                  >
                    <Volume2 className={`h-4 w-4 ${isPlaying ? 'animate-pulse' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
