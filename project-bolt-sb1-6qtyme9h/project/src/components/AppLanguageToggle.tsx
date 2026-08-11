import { Languages } from 'lucide-react';
import { useI18n } from '@/i18n/context';
import type { AppLang } from '@/i18n/strings';

export default function AppLanguageToggle() {
  const { lang, setLang, t } = useI18n();

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
        <Languages className="h-3 w-3" />
        {t('appLanguage')}
      </div>
      <div className="flex rounded-full bg-white/10 p-0.5 text-xs font-bold">
        <button
          onClick={() => setLang('en' as AppLang)}
          className={`rounded-full px-2.5 py-1 transition ${lang === 'en' ? 'bg-cyan-400 text-slate-900' : 'text-slate-300 hover:text-white'}`}
        >
          {t('english')}
        </button>
        <button
          onClick={() => setLang('sw' as AppLang)}
          className={`rounded-full px-2.5 py-1 transition ${lang === 'sw' ? 'bg-cyan-400 text-slate-900' : 'text-slate-300 hover:text-white'}`}
        >
          {t('kiswahili')}
        </button>
      </div>
    </div>
  );
}
