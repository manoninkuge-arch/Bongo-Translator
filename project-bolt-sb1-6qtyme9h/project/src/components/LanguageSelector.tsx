import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X, Globe, MapPin } from 'lucide-react';
import { LANGUAGES, CONTINENTS, type Language } from '@/data/languages';
import { useI18n } from '@/i18n/context';

interface Props {
  label: string;
  value: string;
  onChange: (code: string) => void;
  accent?: 'cyan' | 'amber';
}

export default function LanguageSelector({ label, value, onChange, accent = 'cyan' }: Props) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [groupByContinent, setGroupByContinent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = LANGUAGES.find((l) => l.code === value);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = LANGUAGES;
    if (q) {
      list = LANGUAGES.filter((l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.includes(q) ||
        (l.swahiliName && l.swahiliName.toLowerCase().includes(q))
      );
    }
    return [...list].sort((a, b) => {
      if (a.regional && !b.regional) return -1;
      if (!a.regional && b.regional) return 1;
      return a.name.localeCompare(b.name);
    });
  }, [query]);

  const grouped = useMemo(() => {
    if (!groupByContinent) return null;
    const map: Record<string, Language[]> = {};
    filtered.forEach((l) => {
      (map[l.continent] ||= []).push(l);
    });
    return CONTINENTS.filter((c) => map[c]?.length).map((c) => ({ continent: c, langs: map[c] }));
  }, [filtered, groupByContinent]);

  const accentRing = accent === 'cyan' ? 'focus:border-cyan-400/60 focus:ring-cyan-400/20' : 'focus:border-amber-400/60 focus:ring-amber-400/20';
  const accentDot = accent === 'cyan' ? 'bg-cyan-400' : 'bg-amber-400';

  return (
    <div className="relative flex-1" ref={ref}>
      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</label>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center gap-2 rounded-2xl border border-white/15 bg-slate-800 px-3 py-2.5 text-left transition hover:border-white/30 hover:bg-slate-700 ${accentRing}`}
      >
        <span className="text-xl leading-none">{selected?.flag}</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1">
            <span className="block truncate text-sm font-bold text-white">{selected?.name}</span>
            {selected?.regional && <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />}
          </span>
          <span className="block truncate text-xs font-medium text-slate-200" dir="auto">{selected?.nativeName}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-200 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-slate-800 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            {query && <button onClick={() => setQuery('')} className="text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>}
          </div>
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500">{filtered.length} {t('languagesCount')}</span>
            <button
              onClick={() => setGroupByContinent((g) => !g)}
              className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-white"
            >
              <Globe className="h-3 w-3" />
              {groupByContinent ? t('alphabetical') : t('byContinent')}
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto overscroll-contain py-1">
            {grouped ? grouped.map(({ continent, langs }) => (
              <div key={continent}>
                <div className="sticky top-0 z-10 bg-slate-800 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">{continent}</div>
                {langs.map((l) => (
                  <LangRow key={l.code} l={l} active={l.code === value} accentDot={accentDot} onPick={() => { onChange(l.code); setOpen(false); setQuery(''); }} />
                ))}
              </div>
            )) : filtered.map((l) => (
              <LangRow key={l.code} l={l} active={l.code === value} accentDot={accentDot} onPick={() => { onChange(l.code); setOpen(false); setQuery(''); }} />
            ))}
            {filtered.length === 0 && <div className="px-3 py-6 text-center text-sm text-slate-500">{t('noResults')}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

function LangRow({ l, active, accentDot, onPick }: { l: Language; active: boolean; accentDot: string; onPick: () => void }) {
  return (
    <button
      onClick={onPick}
      className={`flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-white/5 ${active ? 'bg-white/5' : ''}`}
    >
      <span className="text-lg leading-none">{l.flag}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1">
          <span className="block truncate text-sm font-bold text-white">{l.name}</span>
          {l.regional && <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />}
        </span>
        <span className="block truncate text-xs font-medium text-slate-200" dir="auto">{l.nativeName}</span>
      </span>
      {active && <span className={`h-2 w-2 shrink-0 rounded-full ${accentDot}`} />}
    </button>
  );
}
