export interface Language {
  code: string;
  name: string;
  nativeName: string;
  continent: string;
  flag: string;
  rtl?: boolean;
  sampleSign?: string;
  swahiliName?: string;
  regional?: boolean;
  region?: string;
  bcp47: string;
}

export const LANGUAGES: Language[] = [
  { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans', continent: 'Africa', flag: '🇿🇦', swahiliName: 'Kiafrikana', bcp47: 'af' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', continent: 'Africa', flag: '🇪🇹', swahiliName: 'Kiamhari', bcp47: 'am' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', continent: 'Asia', flag: '🇸🇦', rtl: true, sampleSign: 'مرحبا بكم', swahiliName: 'Kiarabu', bcp47: 'ar' },
  { code: 'az', name: 'Azerbaijani', nativeName: 'Azərbaycan', continent: 'Asia', flag: '🇦🇿', swahiliName: 'Kiazabajani', bcp47: 'az' },
  { code: 'be', name: 'Belarusian', nativeName: 'Беларуская', continent: 'Europe', flag: '🇧🇾', swahiliName: 'Kibelarusi', bcp47: 'be' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', continent: 'Europe', flag: '🇧🇬', swahiliName: 'Kibulgaria', bcp47: 'bg' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', continent: 'Asia', flag: '🇧🇩', swahiliName: 'Kibengali', bcp47: 'bn' },
  { code: 'bs', name: 'Bosnian', nativeName: 'Bosanski', continent: 'Europe', flag: '🇧🇦', swahiliName: 'Kibosnia', bcp47: 'bs' },
  { code: 'ca', name: 'Catalan', nativeName: 'Català', continent: 'Europe', flag: '🇪🇸', swahiliName: 'Kikatalani', bcp47: 'ca' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', continent: 'Europe', flag: '🇨🇿', swahiliName: 'Kicheki', bcp47: 'cs' },
  { code: 'cy', name: 'Welsh', nativeName: 'Cymraeg', continent: 'Europe', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', swahiliName: 'Kiweli', bcp47: 'cy' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', continent: 'Europe', flag: '🇩🇰', swahiliName: 'Kidenmaki', bcp47: 'da' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', continent: 'Europe', flag: '🇩🇪', swahiliName: 'Kijerumani', bcp47: 'de' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', continent: 'Europe', flag: '🇬🇷', swahiliName: 'Kigiriki', bcp47: 'el' },
  { code: 'en', name: 'English', nativeName: 'English', continent: 'Europe', flag: '🇬🇧', sampleSign: 'Welcome', swahiliName: 'Kiingereza', bcp47: 'en' },
  { code: 'en-IN', name: 'English (India)', nativeName: 'English (India)', continent: 'Asia', flag: '🇮🇳', sampleSign: 'Welcome', swahiliName: 'Kiingereza (India)', regional: true, region: 'India', bcp47: 'en-IN' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', continent: 'Europe', flag: '🇪🇸', sampleSign: 'Bienvenido', swahiliName: 'Kihispania', bcp47: 'es' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', continent: 'Europe', flag: '🇪🇪', swahiliName: 'Kiestonia', bcp47: 'et' },
  { code: 'eu', name: 'Basque', nativeName: 'Euskara', continent: 'Europe', flag: '🇪🇸', swahiliName: 'Kibaski', bcp47: 'eu' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', continent: 'Asia', flag: '🇮🇷', rtl: true, swahiliName: 'Kiajemi', bcp47: 'fa' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', continent: 'Europe', flag: '🇫🇮', swahiliName: 'Kifini', bcp47: 'fi' },
  { code: 'fr', name: 'French', nativeName: 'Français', continent: 'Europe', flag: '🇫🇷', sampleSign: 'Bienvenue', swahiliName: 'Kifaransa', bcp47: 'fr' },
  { code: 'ga', name: 'Irish', nativeName: 'Gaeilge', continent: 'Europe', flag: '🇮🇪', swahiliName: 'Kiayalandi', bcp47: 'ga' },
  { code: 'gl', name: 'Galician', nativeName: 'Galego', continent: 'Europe', flag: '🇪🇸', swahiliName: 'Kigalisia', bcp47: 'gl' },
  { code: 'gu', name: 'Gujarati (Gujarat)', nativeName: 'ગુજરાતી', continent: 'Asia', flag: '🇮🇳', sampleSign: 'સ્વાગત છે', swahiliName: 'Kigujarati (Gujarat)', regional: true, region: 'Gujarat', bcp47: 'gu' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', continent: 'Asia', flag: '🇮🇱', rtl: true, swahiliName: 'Kiebrania', bcp47: 'he' },
  { code: 'hi', name: 'Hindi (New Delhi)', nativeName: 'हिन्दी', continent: 'Asia', flag: '🇮🇳', sampleSign: 'स्वागत है', swahiliName: 'Kihindi (New Delhi)', regional: true, region: 'New Delhi', bcp47: 'hi' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', continent: 'Europe', flag: '🇭🇷', swahiliName: 'Kikroashia', bcp47: 'hr' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', continent: 'Europe', flag: '🇭🇺', swahiliName: 'Kihangaria', bcp47: 'hu' },
  { code: 'hy', name: 'Armenian', nativeName: 'Հայերեն', continent: 'Asia', flag: '🇦🇲', swahiliName: 'Kiarmenia', bcp47: 'hy' },
  { code: 'id', name: 'Indonesian', nativeName: 'Indonesia', continent: 'Asia', flag: '🇮🇩', swahiliName: 'Kiindonesia', bcp47: 'id' },
  { code: 'is', name: 'Icelandic', nativeName: 'Íslenska', continent: 'Europe', flag: '🇮🇸', swahiliName: 'Kiaislandi', bcp47: 'is' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', continent: 'Europe', flag: '🇮🇹', swahiliName: 'Kiitaliano', bcp47: 'it' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', continent: 'Asia', flag: '🇯🇵', sampleSign: 'ようこそ', swahiliName: 'Kijapani', bcp47: 'ja' },
  { code: 'jv', name: 'Javanese', nativeName: 'Basa Jawa', continent: 'Asia', flag: '🇮🇩', swahiliName: 'Kijava', bcp47: 'jv' },
  { code: 'ka', name: 'Georgian', nativeName: 'ქართული', continent: 'Asia', flag: '🇬🇪', swahiliName: 'Kijojia', bcp47: 'ka' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақ', continent: 'Asia', flag: '🇰🇿', swahiliName: 'Kikazaki', bcp47: 'kk' },
  { code: 'km', name: 'Khmer', nativeName: 'ខ្មែរ', continent: 'Asia', flag: '🇰🇭', swahiliName: 'Kikambodia', bcp47: 'km' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kikanada', bcp47: 'kn' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', continent: 'Asia', flag: '🇰🇷', sampleSign: '환영합니다', swahiliName: 'Kikorea', bcp47: 'ko' },
  { code: 'ku', name: 'Kurdish', nativeName: 'Kurdî', continent: 'Asia', flag: '🏳️', swahiliName: 'Kikurdi', bcp47: 'ku' },
  { code: 'lo', name: 'Lao', nativeName: 'ລາວ', continent: 'Asia', flag: '🇱🇦', swahiliName: 'Kilaosi', bcp47: 'lo' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', continent: 'Europe', flag: '🇱🇹', swahiliName: 'Kilithuania', bcp47: 'lt' },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', continent: 'Europe', flag: '🇱🇻', swahiliName: 'Kilatvia', bcp47: 'lv' },
  { code: 'mg', name: 'Malagasy', nativeName: 'Malagasy', continent: 'Africa', flag: '🇲🇬', swahiliName: 'Kimalagasi', bcp47: 'mg' },
  { code: 'mi', name: 'Maori', nativeName: 'Māori', continent: 'Oceania', flag: '🇳🇿', swahiliName: 'Kimaori', bcp47: 'mi' },
  { code: 'mk', name: 'Macedonian', nativeName: 'Македонски', continent: 'Europe', flag: '🇲🇰', swahiliName: 'Kimasedonia', bcp47: 'mk' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kimalayalam', bcp47: 'ml' },
  { code: 'mn', name: 'Mongolian', nativeName: 'Монгол', continent: 'Asia', flag: '🇲🇳', swahiliName: 'Kimongolia', bcp47: 'mn' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kimarathi', bcp47: 'mr' },
  { code: 'ms', name: 'Malay', nativeName: 'Melayu', continent: 'Asia', flag: '🇲🇾', swahiliName: 'Kimalesia', bcp47: 'ms' },
  { code: 'my', name: 'Burmese', nativeName: 'ဗမာ', continent: 'Asia', flag: '🇲🇲', swahiliName: 'Kiburma', bcp47: 'my' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', continent: 'Asia', flag: '🇳🇵', swahiliName: 'Kinepali', bcp47: 'ne' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', continent: 'Europe', flag: '🇳🇱', swahiliName: 'Kiholanzi', bcp47: 'nl' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', continent: 'Europe', flag: '🇳🇴', swahiliName: 'Kinorwei', bcp47: 'no' },
  { code: 'ny', name: 'Chichewa', nativeName: 'Chichewa', continent: 'Africa', flag: '🇲🇼', swahiliName: 'Kichewa', bcp47: 'ny' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kiodia', bcp47: 'or' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kipunjabi', bcp47: 'pa' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', continent: 'Europe', flag: '🇵🇱', swahiliName: 'Kipolandi', bcp47: 'pl' },
  { code: 'ps', name: 'Pashto', nativeName: 'پښتو', continent: 'Asia', flag: '🇦🇫', rtl: true, swahiliName: 'Kipashto', bcp47: 'ps' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', continent: 'Europe', flag: '🇵🇹', sampleSign: 'Bem-vindo', swahiliName: 'Kireno', bcp47: 'pt' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', continent: 'Europe', flag: '🇷🇴', swahiliName: 'Kiromania', bcp47: 'ro' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', continent: 'Europe', flag: '🇷🇺', swahiliName: 'Kirusi', bcp47: 'ru' },
  { code: 'rw', name: 'Kinyarwanda', nativeName: 'Kinyarwanda', continent: 'Africa', flag: '🇷🇼', swahiliName: 'Kinyarwanda', bcp47: 'rw' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', continent: 'Asia', flag: '🇱🇰', swahiliName: 'Kisinhala', bcp47: 'si' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', continent: 'Europe', flag: '🇸🇰', swahiliName: 'Kislovakia', bcp47: 'sk' },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina', continent: 'Europe', flag: '🇸🇮', swahiliName: 'Kislovenia', bcp47: 'sl' },
  { code: 'so', name: 'Somali', nativeName: 'Soomaali', continent: 'Africa', flag: '🇸🇴', swahiliName: 'Kisomali', bcp47: 'so' },
  { code: 'sq', name: 'Albanian', nativeName: 'Shqip', continent: 'Europe', flag: '🇦🇱', swahiliName: 'Kialbania', bcp47: 'sq' },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', continent: 'Europe', flag: '🇷🇸', swahiliName: 'Kiserbia', bcp47: 'sr' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', continent: 'Europe', flag: '🇸🇪', swahiliName: 'Kiswidi', bcp47: 'sv' },
  { code: 'sw-TZ', name: 'Swahili (Tanzania)', nativeName: 'Kiswahili (Tanzania)', continent: 'Africa', flag: '🇹🇿', swahiliName: 'Kiswahili (Tanzania)', regional: true, region: 'Tanzania', bcp47: 'sw-TZ' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kitamil', bcp47: 'ta' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', continent: 'Asia', flag: '🇮🇳', swahiliName: 'Kitelugu', bcp47: 'te' },
  { code: 'tg', name: 'Tajik', nativeName: 'Тоҷикӣ', continent: 'Asia', flag: '🇹🇯', swahiliName: 'Kitajiki', bcp47: 'tg' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', continent: 'Asia', flag: '🇹🇭', sampleSign: 'ยินดีต้อนรับ', swahiliName: 'Kithai', bcp47: 'th' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', continent: 'Asia', flag: '🇹🇷', swahiliName: 'Kituruki', bcp47: 'tr' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', continent: 'Europe', flag: '🇺🇦', swahiliName: 'Kiukraini', bcp47: 'uk' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', continent: 'Asia', flag: '🇵🇰', rtl: true, swahiliName: 'Kiurdu', bcp47: 'ur' },
  { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbek', continent: 'Asia', flag: '🇺🇿', swahiliName: 'Kiuzbeki', bcp47: 'uz' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', continent: 'Asia', flag: '🇻🇳', swahiliName: 'Kivietinamu', bcp47: 'vi' },
  { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa', continent: 'Africa', flag: '🇿🇦', swahiliName: 'Kixhosa', bcp47: 'xh' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá', continent: 'Africa', flag: '🇳🇬', swahiliName: 'Kiyoruba', bcp47: 'yo' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', continent: 'Asia', flag: '🇨🇳', sampleSign: '欢迎光临', swahiliName: 'Kichina', bcp47: 'zh' },
  { code: 'zu', name: 'Zulu', nativeName: 'isiZulu', continent: 'Africa', flag: '🇿🇦', swahiliName: 'Kizulu', bcp47: 'zu' },
];

export const CONTINENTS = ['Africa', 'Asia', 'Europe', 'Oceania', 'Americas'];

export function getLanguage(code: string): Language {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES.find((l) => l.code === 'en')!;
}

export function getSampleSigns(): Language[] {
  return LANGUAGES.filter((l) => l.sampleSign);
}

export const INDIAN_REGIONAL_CODES = ['hi', 'gu', 'en-IN'];
