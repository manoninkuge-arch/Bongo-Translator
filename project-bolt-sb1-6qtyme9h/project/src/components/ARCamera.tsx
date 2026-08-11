import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Image as ImageIcon, ScanLine, Sparkles, X, RefreshCw } from 'lucide-react';
import { getLanguage, getSampleSigns } from '@/data/languages';
import { useI18n } from '@/i18n/context';

interface Props {
  target: string;
}

const TRANSLATED_SIGN_TEXT: { [code: string]: string } = {
  sw: 'Karibu', en: 'Welcome', 'en-IN': 'Welcome', es: 'Bienvenido', fr: 'Bienvenue', ar: 'أهلاً وسهلا',
  hi: 'स्वागत है', gu: 'સ્વાગત છે', zh: '欢迎光临', ja: 'ようこそ', pt: 'Bem-vindo', de: 'Willkommen',
  it: 'Benvenuto', ru: 'Добро пожаловать', ko: '환영합니다', th: 'ยินดีต้อนรับ', tr: 'Hoş geldiniz', nl: 'Welkom',
};

export default function ARCamera({ target }: Props) {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [selectedSign, setSelectedSign] = useState(getSampleSigns()[0]);
  const [translated, setTranslated] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const tgtLang = getLanguage(target);
  const translatedText = TRANSLATED_SIGN_TEXT[target] || TRANSLATED_SIGN_TEXT[target.split('-')[0]] || 'Welcome';
  const signs = getSampleSigns();

  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach((tk) => tk.stop());
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      setCameraError(t('cameraDenied'));
      setCameraOn(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tk) => tk.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  };

  const runTranslation = () => {
    setScanning(true);
    setTranslated(false);
    setTimeout(() => {
      setScanning(false);
      setTranslated(true);
    }, 1800);
  };

  const pickSign = (code: string) => {
    const s = signs.find((l) => l.code === code);
    if (s) {
      setSelectedSign(s);
      setTranslated(false);
      setUploadedImage(null);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
    setTranslated(false);
  };

  return (
    <div className="relative flex h-full flex-col bg-black">
      {/* Camera viewport */}
      <div className="relative flex-1 overflow-hidden">
        {cameraOn ? (
          <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black">
            {uploadedImage ? (
              <img src={uploadedImage} alt="Uploaded" className="max-h-full max-w-full object-contain" />
            ) : (
              <div className="flex flex-col items-center gap-3 text-slate-500">
                <CameraOff className="h-12 w-12" />
                <p className="px-8 text-center text-sm">{cameraError || t('cameraOff')}</p>
              </div>
            )}
          </div>
        )}

        {/* Scanner overlay */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-8 rounded-3xl border-2 border-cyan-400/40">
            <div className="absolute -left-1 -top-1 h-8 w-8 border-l-4 border-t-4 border-cyan-400 rounded-tl-lg" />
            <div className="absolute -right-1 -top-1 h-8 w-8 border-r-4 border-t-4 border-cyan-400 rounded-tr-lg" />
            <div className="absolute -left-1 -bottom-1 h-8 w-8 border-l-4 border-b-4 border-cyan-400 rounded-bl-lg" />
            <div className="absolute -right-1 -bottom-1 h-8 w-8 border-r-4 border-b-4 border-cyan-400 rounded-br-lg" />
            {scanning && (
              <div className="absolute inset-x-0 top-0 h-full overflow-hidden rounded-3xl">
                <div className="ar-scan-line absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent" />
              </div>
            )}
          </div>
        </div>

        {/* Sign preview */}
        {!translated && !scanning && (
          <div className="absolute inset-x-0 top-6 flex flex-col items-center gap-1">
            <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
              {t('original')} · {selectedSign.name}
            </span>
            <div className="rounded-2xl bg-black/50 px-6 py-3 text-3xl font-bold text-white" dir={selectedSign.rtl ? 'rtl' : 'ltr'}>
              {selectedSign.sampleSign}
            </div>
          </div>
        )}

        {/* Translated overlay */}
        {translated && (
          <div className="absolute inset-x-0 top-1/3 flex flex-col items-center gap-2 px-6">
            <div className="ar-fade-in flex items-center gap-2 rounded-full bg-cyan-500/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Sparkles className="h-3.5 w-3.5" /> {t('translatedTo')} {tgtLang.name}
            </div>
            <div className="ar-fade-in rounded-2xl border border-cyan-400/50 bg-black/70 px-8 py-4 text-4xl font-bold text-cyan-300 shadow-2xl backdrop-blur" dir={tgtLang.rtl ? 'rtl' : 'ltr'}>
              {translatedText}
            </div>
            <button onClick={() => setTranslated(false)} className="mt-2 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20">
              <RefreshCw className="h-3 w-3" /> {t('reScan')}
            </button>
          </div>
        )}

        {/* Top bar */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <button
            onClick={cameraOn ? stopCamera : startCamera}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${cameraOn ? 'bg-red-500/80 text-white' : 'bg-white/15 text-white hover:bg-white/25'}`}
          >
            {cameraOn ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
            {cameraOn ? t('stop') : t('camera')}
          </button>
        </div>
      </div>

      {/* Bottom control panel */}
      <div className="relative z-10 border-t border-white/10 bg-slate-900/95 p-3 backdrop-blur-xl">
        {/* Demo signs row */}
        <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t('demoSigns')}</span>
          {signs.map((s) => (
            <button
              key={s.code}
              onClick={() => pickSign(s.code)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-center transition ${selectedSign.code === s.code && !uploadedImage ? 'border-cyan-400/60 bg-cyan-400/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
            >
              <div className="text-base">{s.flag}</div>
              <div className="text-[9px] font-medium text-slate-300">{s.name.split(' ')[0]}</div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <ImageIcon className="h-4 w-4" /> {t('upload')}
          </button>
          <button
            onClick={runTranslation}
            disabled={scanning}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-3 text-sm font-bold text-white shadow-lg transition active:scale-95 disabled:opacity-60"
          >
            <ScanLine className={`h-4 w-4 ${scanning ? 'animate-pulse' : ''}`} />
            {scanning ? t('scanning') : t('translateSign')}
          </button>
        </div>
        {uploadedImage && (
          <button onClick={() => setUploadedImage(null)} className="mt-2 flex items-center gap-1 text-[10px] text-slate-400 hover:text-white">
            <X className="h-3 w-3" /> {t('removeUpload')}
          </button>
        )}
      </div>
    </div>
  );
}
