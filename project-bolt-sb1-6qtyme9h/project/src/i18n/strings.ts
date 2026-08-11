export type AppLang = 'en' | 'sw';

type Dict = Record<string, { en: string; sw: string }>;

const STRINGS: Dict = {
  appName: { en: 'GlobeTongue', sw: 'GlobeTongue' },
  tagline: { en: 'Speak any language, anywhere', sw: 'Ongea lugha yoyote, popote' },
  aiPowered: { en: 'AI-powered', sw: 'Inatumia AI' },
  appLanguage: { en: 'App Language', sw: 'Lugha ya Programu' },
  english: { en: 'English', sw: 'Kiingereza' },
  kiswahili: { en: 'Kiswahili', sw: 'Kiswahili' },
  sourceLabel: { en: 'Source Language', sw: 'Lugha ya Chanzo' },
  targetLabel: { en: 'Target Language', sw: 'Lugha Lengwa' },
  reverse: { en: 'Reverse languages', sw: 'Badilisha lugha' },
  searchPlaceholder: { en: 'Search 80+ languages…', sw: 'Tafuta lugha 80+…' },
  byContinent: { en: 'By continent', sw: 'Kwa bara' },
  alphabetical: { en: 'Alphabetical', sw: 'Kwa alfabeti' },
  languagesCount: { en: 'languages', sw: 'lugha' },
  noResults: { en: 'No languages found', sw: 'Hakuna lugha zilizopatikana' },
  quickPresets: { en: 'Quick presets', sw: 'Vidokezo vya haraka' },
  tabVoice: { en: 'Voice AI', sw: 'Sauti ya AI' },
  tabAR: { en: 'AR Camera', sw: 'Kamera ya AR' },
  tabEmergency: { en: 'Emergency', sw: 'Mwongozo wa Dharura' },
  toThem: { en: 'To them', sw: 'Kwao' },
  toYou: { en: 'You', sw: 'Wewe' },
  translatedTextHere: { en: 'Translated text appears here', sw: 'Nakala iliyotafsiriwa inaonekana hapa' },
  tapMicToSpeak: { en: 'Tap the mic to speak', sw: 'Bonyeza maikrofoni kuongea' },
  culturalTip: { en: 'Cultural tip', sw: 'Ushauri wa kitamaduni' },
  culturalTips: { en: 'Cultural tips', sw: 'Mashauri ya kitamaduni' },
  casual: { en: 'Casual', sw: 'Kawaida' },
  formal: { en: 'Formal', sw: 'Adabu' },
  twoWay: { en: 'Two-way', sw: 'Njia mbili' },
  camera: { en: 'Camera', sw: 'Kamera' },
  stop: { en: 'Stop', sw: 'Sitisha' },
  cameraOff: { en: 'Camera off. Enable it or pick a demo sign.', sw: 'Kamera imezimwa. Iwashwe au chagua ishara ya mfano.' },
  cameraDenied: { en: 'Camera access denied. Using demo mode — pick a mock sign below.', sw: 'Ruhusa ya kamera imekataliwa. Tunatumia hali ya mfano — chagua ishara hapa chini.' },
  demoSigns: { en: 'Demo signs:', sw: 'Ishara za mfano:' },
  upload: { en: 'Upload', sw: 'Pakia' },
  translateSign: { en: 'Translate sign', sw: 'Tafsiri ishara' },
  scanning: { en: 'Scanning…', sw: 'Inaskeni…' },
  translatedTo: { en: 'Translated to', sw: 'Imetafsiriwa kwa' },
  reScan: { en: 'Re-scan', sw: 'Skeni tena' },
  original: { en: 'Original', sw: 'Asili' },
  removeUpload: { en: 'Remove uploaded image', sw: 'Ondoa paka iliyopakiwa' },
  offlineReady: { en: 'Works offline', sw: 'Inafanya kazi bila mtandao' },
  medical: { en: 'Medical', sw: 'Matibabu' },
  directions: { en: 'Directions', sw: 'Maelekezo' },
  food: { en: 'Food', sw: 'Chakula' },
  help: { en: 'Help', sw: 'Msaada' },
  quickListen: { en: 'Quick listen', sw: 'Sikiliza haraka' },
  listening: { en: 'Listening', sw: 'Inasikiliza' },
  foodDining: { en: 'Food & Dining', sw: 'Chakula & Kula' },
  showingRespect: { en: 'Showing Respect', sw: 'Kuonyesha Heshima' },
  bodyLanguage: { en: 'Body Language', sw: 'Lugha ya Mwili' },
};

export type StringKey = keyof typeof STRINGS;

export const UI = STRINGS;

export function getUIStrings(lang: AppLang): Record<StringKey, string> {
  const result = {} as Record<StringKey, string>;
  (Object.keys(STRINGS) as StringKey[]).forEach((k) => {
    result[k] = STRINGS[k][lang];
  });
  return result;
}
