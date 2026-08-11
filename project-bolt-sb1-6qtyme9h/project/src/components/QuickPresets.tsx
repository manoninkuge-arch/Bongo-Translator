import { useI18n } from '@/i18n/context';

interface Preset {
  code: string;
  emoji: string;
  labelEn: string;
  labelSw: string;
}

const PRESETS: Preset[] = [
  { code: 'hi', emoji: '📍', labelEn: 'Delhi Hindi', labelSw: 'Kihindi Delhi' },
  { code: 'gu', emoji: '🦚', labelEn: 'Gujarati', labelSw: 'Kigujarati' },
  { code: 'en-IN', emoji: '🇬🇧', labelEn: 'English (IN)', labelSw: 'Kiingereza (IN)' },
];

interface Props {
  target: string;
  onPick: (code: string) => void;
}

export default function QuickPresets({ target, onPick }: Props) {
  const { lang } = useI18n();

  return (
    <div className="mt-2.5 flex items-center gap-2">
      {PRESETS.map((p) => {
        const active = target === p.code;
        return (
          <button
            key={p.code}
            onClick={() => onPick(p.code)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${active ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-300' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'}`}
          >
            <span>{p.emoji}</span>
            {lang === 'sw' ? p.labelSw : p.labelEn}
          </button>
        );
      })}
    </div>
  );
}
