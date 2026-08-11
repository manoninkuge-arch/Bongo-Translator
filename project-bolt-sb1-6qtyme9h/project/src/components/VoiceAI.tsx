import { useCallback, useState } from 'react';
import { Mic, MicOff, Sparkles, Volume2, X, Utensils, Heart, User, type LucideIcon } from 'lucide-react';
import { getLanguage } from '@/data/languages';
import { getCulturalTips, type CulturalTip } from '@/data/phrases';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useI18n } from '@/i18n/context';
import { type StringKey } from '@/i18n/strings';
import Waveform from './Waveform';

interface Props {
  source: string;
  target: string;
  tone: 'casual' | 'formal';
  onToneChange: (t: 'casual' | 'formal') => void;
}

interface Msg {
  fromLang: string;
  toLang: string;
  sourceText: string;
  targetText: string;
}

const MOCK_TRANSLATIONS: { [key: string]: string[] } = {
  sw: ['Jambo, habari yako?', 'Asante sana', 'Nina njaa', 'Niko salama', 'Tafadhali nisaidie'],
  hi: ['नमस्ते, आप कैसे हैं?', 'बहुत धन्यवाद', 'मुझे भूख लगी है', 'मैं ठीक हूँ', 'कृपया मेरी मदद करें'],
  gu: ['નમસ્તે, તમે કેમ છો?', 'ખૂબ આભાર', 'મને ભૂખ લાગી છે', 'હું ઠીક છું', 'મદદ કરો'],
  'en-IN': ['Hello, how are you?', 'Thank you very much', 'I am hungry', 'I am fine', 'Please help me'],
  es: ['Hola, ¿cómo estás?', 'Muchas gracias', 'Tengo hambre', 'Estoy bien', 'Por favor, ayúdeme'],
  fr: ['Bonjour, comment ça va ?', 'Merci beaucoup', 'J\u2019ai faim', 'Je vais bien', 'Aidez-moi s\u2019il vous plaît'],
  ar: ['مرحبا، كيف حالك؟', 'شكرا جزيلا', 'أنا جائع', 'أنا بخير', 'الرجاء مساعدتي'],
  zh: ['你好，你好吗？', '非常感谢', '我饿了', '我很好', '请帮帮我'],
  ja: ['こんにちは、お元気ですか？', 'ありがとうございます', 'お腹が空きました', '元気です', '助けてください'],
  default: ['Hello, how are you?', 'Thank you very much', 'I am hungry', 'I am fine', 'Please help me'],
};

function mockTranslate(text: string, lang: string): string {
  const base = lang.split('-')[0];
  const arr = MOCK_TRANSLATIONS[lang] || MOCK_TRANSLATIONS[base] || MOCK_TRANSLATIONS.default;
  return arr[Math.floor(Math.random() * arr.length)];
}

const TIP_ICONS: Record<string, LucideIcon> = {
  Utensils, Heart, User,
};

export default function VoiceAI({ source, target, tone, onToneChange }: Props) {
  const { t, lang } = useI18n();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [showTips, setShowTips] = useState(false);
  const synth = useSpeechSynthesis();

  const srcLang = getLanguage(source);
  const tgtLang = getLanguage(target);
  const tips = getCulturalTips(target);

  const topRec = useSpeechRecognition({
    lang: tgtLang.bcp47,
    onResult: (text) => {
      const translated = mockTranslate(text, srcLang.code);
      setTopText(text);
      setBottomText(translated);
      setMessages((m) => [{ fromLang: target, toLang: source, sourceText: text, targetText: translated }, ...m].slice(0, 6));
    },
  });
  const bottomRec = useSpeechRecognition({
    lang: srcLang.bcp47,
    onResult: (text) => {
      const translated = mockTranslate(text, tgtLang.code);
      setBottomText(text);
      setTopText(translated);
      setMessages((m) => [{ fromLang: source, toLang: target, sourceText: text, targetText: translated }, ...m].slice(0, 6));
    },
  });

  const handleTopMic = () => { if (topRec.listening) topRec.stop(); else { setTopText(''); topRec.start(); } };
  const handleBottomMic = () => { if (bottomRec.listening) bottomRec.stop(); else { setBottomText(''); bottomRec.start(); } };

  const speakTop = () => synth.speak(topText, tgtLang.bcp47, 'top');
  const speakBottom = () => synth.speak(bottomText, srcLang.bcp47, 'bottom');

  return (
    <div className="flex h-full flex-col">
      {/* Top half — faces the other person */}
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 p-5">
        <div className="absolute left-4 top-3 flex items-center gap-1.5 rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
          <span className="text-sm">{tgtLang.flag}</span> {tgtLang.name} · {t('toThem')}
        </div>
        <div className="absolute right-4 top-3 z-10">
          <button
            onClick={() => setShowTips(true)}
            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-white/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> {t('culturalTip')}
          </button>
        </div>
        <div className="flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
          <p className="text-2xl font-bold leading-snug text-white sm:text-3xl" dir={tgtLang.rtl ? 'rtl' : 'ltr'}>
            {topText || <span className="text-slate-600">{t('translatedTextHere')}</span>}
          </p>
          {(topRec.listening || synth.speakingId === 'top') && (
            <Waveform active className="mt-6 h-12 w-full max-w-xs" color="bg-amber-300" />
          )}
        </div>
        <div className="flex items-center gap-3 pb-2">
          <button
            onClick={speakTop}
            disabled={!topText}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-30"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button
            onClick={handleTopMic}
            className={`flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition active:scale-90 ${topRec.listening ? 'bg-amber-400 text-slate-900' : 'bg-white/15 text-white hover:bg-white/25'}`}
          >
            {topRec.listening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center justify-center gap-2 bg-slate-950 py-1.5">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600">{t('twoWay')}</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* Bottom half — faces user */}
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-500/10 p-5">
        <div className="absolute left-4 top-3 flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
          <span className="text-sm">{srcLang.flag}</span> {srcLang.name} · {t('toYou')}
        </div>
        <div className="absolute right-4 top-3 flex items-center gap-1.5">
          <ToneToggle tone={tone} onChange={onToneChange} casualLabel={t('casual')} formalLabel={t('formal')} />
        </div>
        <div className="flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
          <p className="text-2xl font-bold leading-snug text-white sm:text-3xl" dir={srcLang.rtl ? 'rtl' : 'ltr'}>
            {bottomText || <span className="text-slate-600">{t('tapMicToSpeak')}</span>}
          </p>
          {(bottomRec.listening || synth.speakingId === 'bottom') && (
            <Waveform active className="mt-6 h-12 w-full max-w-xs" color="bg-cyan-300" />
          )}
        </div>
        <div className="flex items-center gap-3 pb-2">
          <button
            onClick={speakBottom}
            disabled={!bottomText}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-30"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button
            onClick={handleBottomMic}
            className={`flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition active:scale-90 ${bottomRec.listening ? 'bg-cyan-400 text-slate-900' : 'bg-white/15 text-white hover:bg-white/25'}`}
          >
            {bottomRec.listening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Cultural tips sheet */}
      {showTips && (
        <CulturalTipsSheet tips={tips} lang={lang} title={`${tgtLang.name} · ${t('culturalTips')}`} onClose={() => setShowTips(false)} />
      )}
    </div>
  );
}

function ToneToggle({ tone, onChange, casualLabel, formalLabel }: { tone: 'casual' | 'formal'; onChange: (t: 'casual' | 'formal') => void; casualLabel: string; formalLabel: string }) {
  return (
    <div className="flex rounded-full bg-white/10 p-0.5 text-[10px] font-semibold">
      <button
        onClick={() => onChange('casual')}
        className={`rounded-full px-2.5 py-1 transition ${tone === 'casual' ? 'bg-cyan-400 text-slate-900' : 'text-slate-300'}`}
      >
        {casualLabel}
      </button>
      <button
        onClick={() => onChange('formal')}
        className={`rounded-full px-2.5 py-1 transition ${tone === 'formal' ? 'bg-amber-400 text-slate-900' : 'text-slate-300'}`}
      >
        {formalLabel}
      </button>
    </div>
  );
}

function CulturalTipsSheet({ tips, lang, title, onClose }: { tips: CulturalTip[]; lang: 'en' | 'sw'; title: string; onClose: () => void }) {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 z-40 flex items-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative max-h-[75%] w-full overflow-y-auto rounded-t-3xl border-t border-white/10 bg-slate-900 p-5 pb-8" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white">
            <Sparkles className="h-5 w-5 text-amber-300" /> {title}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button>
        </div>
        <ul className="space-y-3">
          {tips.map((tip, i) => {
            const Icon = TIP_ICONS[tip.icon] || Sparkles;
            const labelKey = tip.category as StringKey;
            return (
              <li key={i} className="rounded-2xl bg-white/5 p-4">
                <div className="mb-1.5 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15">
                    <Icon className="h-4 w-4 text-amber-300" />
                  </div>
                  <h4 className="text-sm font-bold text-amber-300">{t(labelKey)}</h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{lang === 'sw' ? tip.textSw : tip.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
