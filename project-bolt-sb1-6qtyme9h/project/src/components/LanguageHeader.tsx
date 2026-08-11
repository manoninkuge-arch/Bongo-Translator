import { ArrowLeftRight } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { useI18n } from '@/i18n/context';

interface Props {
  source: string;
  target: string;
  onSourceChange: (code: string) => void;
  onTargetChange: (code: string) => void;
  onSwap: () => void;
}

export default function LanguageHeader({ source, target, onSourceChange, onTargetChange, onSwap }: Props) {
  const { t } = useI18n();

  return (
    <div>
      <div className="flex items-end gap-2">
        <LanguageSelector label={t('sourceLabel')} value={source} onChange={onSourceChange} accent="cyan" />
        <button
          onClick={onSwap}
          aria-label={t('reverse')}
          className="mb-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-cyan-500/20 to-amber-500/20 text-white transition active:scale-90 hover:from-cyan-500/30 hover:to-amber-500/30"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <LanguageSelector label={t('targetLabel')} value={target} onChange={onTargetChange} accent="amber" />
      </div>
    </div>
  );
}
