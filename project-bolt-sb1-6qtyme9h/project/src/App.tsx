import { useEffect, useState } from 'react';
import { Mic, Camera, Siren, Ear, Languages as LangIcon, Sparkles } from 'lucide-react';
import { I18nProvider, useI18n } from '@/i18n/context';
import { type StringKey } from '@/i18n/strings';
import LanguageHeader from '@/components/LanguageHeader';
import QuickPresets from '@/components/QuickPresets';
import AppLanguageToggle from '@/components/AppLanguageToggle';
import VoiceAI from '@/components/VoiceAI';
import ARCamera from '@/components/ARCamera';
import EmergencyGuide from '@/components/EmergencyGuide';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { getLanguage } from '@/data/languages';
import Waveform from '@/components/Waveform';

type Tab = 'voice' | 'ar' | 'emergency';
type Tone = 'casual' | 'formal';

const STORAGE_KEY = 'globetongue-prefs';

interface Prefs {
  source: string;
  target: string;
  tone: Tone;
}

function AppInner() {
  const { t } = useI18n();
  const [prefs, setPrefs] = useState<Prefs>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { source: parsed.source || 'sw-TZ', target: parsed.target || 'hi', tone: parsed.tone || 'casual' };
      }
    } catch { /* noop */ }
    return { source: 'sw-TZ', target: 'hi', tone: 'casual' };
  });
  const [tab, setTab] = useState<Tab>('voice');
  const [quickListen, setQuickListen] = useState(false);

  const { source, target, tone } = prefs;

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch { /* noop */ }
  }, [prefs]);

  const swap = () => setPrefs((p) => ({ ...p, source: p.target, target: p.source }));
  const setTone = (tn: Tone) => setPrefs((p) => ({ ...p, tone: tn }));

  const quickRec = useSpeechRecognition({
    lang: getLanguage(source).bcp47,
    onResult: () => setQuickListen(false),
  });
  const synth = useSpeechSynthesis();

  const handleQuickListen = () => {
    if (quickListen || quickRec.listening) {
      quickRec.stop();
      setQuickListen(false);
      return;
    }
    setQuickListen(true);
    quickRec.start();
  };

  const tabs: { id: Tab; labelKey: StringKey; icon: typeof Mic }[] = [
    { id: 'voice', labelKey: 'tabVoice', icon: Mic },
    { id: 'ar', labelKey: 'tabAR', icon: Camera },
    { id: 'emergency', labelKey: 'tabEmergency', icon: Siren },
  ];

  return (
    <div className="app-shell flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-950 text-white">
      {/* Brand + language header */}
      <header className="shrink-0 border-b border-white/10 bg-slate-950 px-4 pb-3 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg">
              <LangIcon className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-none tracking-tight">{t('appName')}</h1>
              <p className="text-[10px] text-slate-500">{t('tagline')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-slate-400 sm:flex">
              <Sparkles className="h-3 w-3 text-cyan-400" /> {t('aiPowered')}
            </div>
            <AppLanguageToggle />
          </div>
        </div>
        <LanguageHeader
          source={source}
          target={target}
          onSourceChange={(c) => setPrefs((p) => ({ ...p, source: c }))}
          onTargetChange={(c) => setPrefs((p) => ({ ...p, target: c }))}
          onSwap={swap}
        />
        <QuickPresets target={target} onPick={(c) => setPrefs((p) => ({ ...p, target: c }))} />
      </header>

      {/* Tab content */}
      <main className="relative flex-1 overflow-hidden">
        {tab === 'voice' && <VoiceAI source={source} target={target} tone={tone} onToneChange={setTone} />}
        {tab === 'ar' && <ARCamera target={target} />}
        {tab === 'emergency' && <EmergencyGuide target={target} />}
      </main>

      {/* Floating quick-listen widget */}
      <button
        onClick={handleQuickListen}
        aria-label={t('quickListen')}
        className={`absolute bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition active:scale-90 ${quickRec.listening ? 'bg-cyan-400 text-slate-900' : 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'}`}
      >
        {quickRec.listening ? (
          <Waveform active bars={5} className="h-5 w-6" color="bg-slate-900" />
        ) : (
          <Ear className="h-6 w-6" />
        )}
        <span className="absolute inset-0 -z-10 rounded-full bg-cyan-400/40 animate-ping" style={{ animationDuration: '2.5s' }} />
      </button>

      {/* Bottom navigation */}
      <nav className="relative z-20 flex shrink-0 items-center justify-around border-t border-white/10 bg-slate-950/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl">
        {tabs.map((tb) => {
          const active = tab === tb.id;
          const Icon = tb.icon;
          return (
            <button
              key={tb.id}
              onClick={() => setTab(tb.id)}
              className="group relative flex flex-1 flex-col items-center gap-1 py-1.5"
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-2xl transition ${active ? 'bg-white/10' : 'group-hover:bg-white/5'}`}>
                <Icon className={`h-5 w-5 transition ${active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              </div>
              <span className={`text-[10px] font-semibold transition ${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
                {t(tb.labelKey)}
              </span>
              {active && <span className="absolute -top-0.5 h-0.5 w-8 rounded-full bg-cyan-400" />}
            </button>
          );
        })}
      </nav>

      {/* Quick-listen status toast */}
      {quickRec.transcript && (
        <div className="absolute bottom-40 left-1/2 z-30 -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-900/95 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">{t('listening')} · {getLanguage(source).name}</p>
          <p className="mt-0.5 text-sm text-white">{quickRec.transcript}</p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppInner />
    </I18nProvider>
  );
}
