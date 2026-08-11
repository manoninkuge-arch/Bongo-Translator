export interface Phrase {
  id: string;
  category: 'medical' | 'directions' | 'food' | 'help';
  icon: string;
  swahili: string;
  english: string;
  hindi: string;
  translations: { [langCode: string]: string };
}

export const CATEGORIES = [
  { id: 'medical', labelKey: 'medical', color: 'red' },
  { id: 'directions', labelKey: 'directions', color: 'blue' },
  { id: 'food', labelKey: 'food', color: 'amber' },
  { id: 'help', labelKey: 'help', color: 'emerald' },
] as const;

export const PHRASES: Phrase[] = [
  {
    id: 'companion_no_lang',
    category: 'medical',
    icon: 'Users',
    swahili: 'Menzangu hazungumzi Kiingereza wala Kihindi',
    english: 'My companion does not speak English or Hindi',
    hindi: 'मेरे साथी को अंग्रेजी या हिंदी नहीं आती।',
    translations: {
      sw: 'Menzangu hazungumzi Kiingereza wala Kihindi',
      en: 'My companion does not speak English or Hindi',
      hi: 'मेरे साथी को अंग्रेजी या हिंदी नहीं आती।',
      'en-IN': 'My companion does not speak English or Hindi',
    },
  },
  {
    id: 'pharmacy_stomach',
    category: 'medical',
    icon: 'Pill',
    swahili: 'Nahitaji duka la dawa kwa ajili ya dawa ya tumbo',
    english: 'I need a pharmacy for stomach medicine',
    hindi: 'मुझे पेट की दवा के लिए फार्मेसी चाहिए।',
    translations: {
      sw: 'Nahitaji duka la dawa kwa ajili ya dawa ya tumbo',
      en: 'I need a pharmacy for stomach medicine',
      hi: 'मुझे पेट की दवा के लिए फार्मेसी चाहिए।',
      'en-IN': 'I need a pharmacy for stomach medicine',
      fr: 'J\u2019ai besoin d\u2019une pharmacie pour des médicaments contre l\u2019estomac',
      es: 'Necesito una farmacia para medicina del estómago',
      ar: 'أحتاج صيدلية لدواء للمعدة',
    },
  },
  {
    id: 'nearest_hospital',
    category: 'medical',
    icon: 'Building2',
    swahili: 'Tafadhali nipeleke hospitali ya karibu',
    english: 'Please take me to the nearest hospital',
    hindi: 'कृपया मुझे नजदीकी अस्पताल ले जाएं।',
    translations: {
      sw: 'Tafadhali nipeleke hospitali ya karibu',
      en: 'Please take me to the nearest hospital',
      hi: 'कृपया मुझे नजदीकी अस्पताल ले जाएं।',
      'en-IN': 'Please take me to the nearest hospital',
      fr: 'S\u2019il vous plaît, emmenez-moi à l\u2019hôpital le plus proche',
      es: 'Por favor, lléveme al hospital más cercano',
      ar: 'من فضلك خذني إلى أقرب مستشفى',
    },
  },
  {
    id: 'doctor',
    category: 'medical',
    icon: 'Stethoscope',
    swahili: 'Nahitaji daktari',
    english: 'I need a doctor',
    hindi: 'मुझे डॉक्टर चाहिए।',
    translations: {
      sw: 'Nahitaji daktari', en: 'I need a doctor', hi: 'मुझे डॉक्टर चाहिए।', 'en-IN': 'I need a doctor',
      fr: 'J\u2019ai besoin d\u2019un médecin', es: 'Necesito un médico', ar: 'أحتاج طبيبًا',
    },
  },
  {
    id: 'allergic',
    category: 'medical',
    icon: 'AlertTriangle',
    swahili: 'Nina mzio na hii',
    english: 'I am allergic to this',
    hindi: 'मुझे इससे एलर्जी है।',
    translations: {
      sw: 'Nina mzio na hii', en: 'I am allergic to this', hi: 'मुझे इससे एलर्जी है।', 'en-IN': 'I am allergic to this',
      fr: 'Je suis allergique à ça', es: 'Soy alérgico a esto', ar: 'لدي حساسية من هذا',
    },
  },
  {
    id: 'severe_pain',
    category: 'medical',
    icon: 'Activity',
    swahili: 'Nana maumivu makali',
    english: 'I am in severe pain',
    hindi: 'मुझे तेज़ दर्द है।',
    translations: {
      sw: 'Nana maumivu makali', en: 'I am in severe pain', hi: 'मुझे तेज़ दर्द है।', 'en-IN': 'I am in severe pain',
      fr: 'J\u2019ai très mal', es: 'Tengo mucho dolor', ar: 'أشعر بألم شديد',
    },
  },
  {
    id: 'restroom',
    category: 'directions',
    icon: 'MapPin',
    swahili: 'Choo kiko wapi?',
    english: 'Where is the restroom?',
    hindi: 'शौचालय कहाँ है?',
    translations: {
      sw: 'Choo kiko wapi?', en: 'Where is the restroom?', hi: 'शौचालय कहाँ है?', 'en-IN': 'Where is the restroom?',
      fr: 'Où sont les toilettes ?', es: '¿Dónde está el baño?', ar: 'أين الحمام؟',
    },
  },
  {
    id: 'airport',
    category: 'directions',
    icon: 'Plane',
    swahili: 'Nifanyeaje kuenda uwanja wa ndege?',
    english: 'How do I get to the airport?',
    hindi: 'हवाई अड्डे कैसे जाऊँ?',
    translations: {
      sw: 'Nifanyeaje kuenda uwanja wa ndege?', en: 'How do I get to the airport?', hi: 'हवाई अड्डे कैसे जाऊँ?', 'en-IN': 'How do I get to the airport?',
      fr: 'Comment aller à l\u2019aéroport ?', es: '¿Cómo llego al aeropuerto?', ar: 'كيف أصل إلى المطار؟',
    },
  },
  {
    id: 'taxi',
    category: 'directions',
    icon: 'Car',
    swahili: 'Niitishe teksi',
    english: 'Call me a taxi',
    hindi: 'मेरे लिए टैक्सी बुलाइए।',
    translations: {
      sw: 'Niitushe teksi', en: 'Call me a taxi', hi: 'मेरे लिए टैक्सी बुलाइए।', 'en-IN': 'Call me a taxi',
      fr: 'Appelez-moi un taxi', es: 'Llámeme un taxi', ar: 'استدعِ لي سيارة أجرة',
    },
  },
  {
    id: 'train',
    category: 'directions',
    icon: 'TrainFront',
    swahili: 'Kituo cha gari moshi kiko wapi?',
    english: 'Where is the train station?',
    hindi: 'रेलवे स्टेशन कहाँ है?',
    translations: {
      sw: 'Kituo cha gari moshi kiko wapi?', en: 'Where is the train station?', hi: 'रेलवे स्टेशन कहाँ है?', 'en-IN': 'Where is the train station?',
      fr: 'Où est la gare ?', es: '¿Dónde está la estación de tren?', ar: 'أين محطة القطار؟',
    },
  },
  {
    id: 'spicy_food',
    category: 'food',
    icon: 'Flame',
    swahili: 'Je, chakula hiki kina pilipili sana?',
    english: 'Is this food very spicy?',
    hindi: 'क्या यह खाना बहुत तीखा है?',
    translations: {
      sw: 'Je, chakula hiki kina pilipili sana?',
      en: 'Is this food very spicy?',
      hi: 'क्या यह खाना बहुत तीखा है?',
      'en-IN': 'Is this food very spicy?',
      fr: 'Est-ce que ce plat est très épicé ?',
      es: '¿Esta comida es muy picante?',
      ar: 'هل هذا الطعام حار جداً؟',
    },
  },
  {
    id: 'bottled_water',
    category: 'food',
    icon: 'Droplets',
    swahili: 'Tunaweza kununua wapi maji ya kunywa ya chupa?',
    english: 'Where can we buy bottled drinking water?',
    hindi: 'हम बोतल बंद पीने का पानी कहाँ से खरीद सकते हैं?',
    translations: {
      sw: 'Tunaweza kununua wapi maji ya kunywa ya chupa?',
      en: 'Where can we buy bottled drinking water?',
      hi: 'हम बोतल बंद पीने का पानी कहाँ से खरीद सकते हैं?',
      'en-IN': 'Where can we buy bottled drinking water?',
      fr: 'Où peut-on acheter de l\u2019eau en bouteille ?',
      es: '¿Dónde podemos comprar agua embotellada?',
      ar: 'أين يمكننا شراء ماء معبأ؟',
    },
  },
  {
    id: 'menu',
    category: 'food',
    icon: 'Utensils',
    swahili: 'Nione menyu',
    english: 'Can I see the menu?',
    hindi: 'क्या मैं मेनू देख सकता हूँ?',
    translations: {
      sw: 'Nione menyu', en: 'Can I see the menu?', hi: 'क्या मैं मेनू देख सकता हूँ?', 'en-IN': 'Can I see the menu?',
      fr: 'Le menu, s\u2019il vous plaît', es: '¿Puedo ver el menú?', ar: 'هل يمكنني رؤية القائمة؟',
    },
  },
  {
    id: 'vegetarian',
    category: 'food',
    icon: 'Salad',
    swahili: 'Sili nyama',
    english: 'I am vegetarian',
    hindi: 'मैं शाकाहारी हूँ।',
    translations: {
      sw: 'Sili nyama', en: 'I am vegetarian', hi: 'मैं शाकाहारी हूँ।', 'en-IN': 'I am vegetarian',
      fr: 'Je suis végétarien', es: 'Soy vegetariano', ar: 'أنا نباتي',
    },
  },
  {
    id: 'help',
    category: 'help',
    icon: 'Siren',
    swahili: 'Tafadhali nisaidie',
    english: 'Please help me',
    hindi: 'कृपया मेरी मदद करें।',
    translations: {
      sw: 'Tafadhali nisaidie', en: 'Please help me', hi: 'कृपया मेरी मदद करें।', 'en-IN': 'Please help me',
      fr: 'Aidez-moi, s\u2019il vous plaît', es: 'Por favor, ayúdeme', ar: 'الرجاء مساعدتي',
    },
  },
  {
    id: 'police',
    category: 'help',
    icon: 'Shield',
    swahili: 'Waitisha polisi',
    english: 'Call the police',
    hindi: 'पुलिस को बुलाइए।',
    translations: {
      sw: 'Waitisha polisi', en: 'Call the police', hi: 'पुलिस को बुलाइए।', 'en-IN': 'Call the police',
      fr: 'Appelez la police', es: 'Llame a la policía', ar: 'اتصل بالشرطة',
    },
  },
  {
    id: 'lost',
    category: 'help',
    icon: 'Compass',
    swahili: 'Nimepotea',
    english: 'I am lost',
    hindi: 'मैं रास्ता भटक गया हूँ।',
    translations: {
      sw: 'Nimepotea', en: 'I am lost', hi: 'मैं रास्ता भटक गया हूँ।', 'en-IN': 'I am lost',
      fr: 'Je suis perdu', es: 'Estoy perdido', ar: 'أنا ضائع',
    },
  },
  {
    id: 'robbed',
    category: 'help',
    icon: 'AlertOctagon',
    swahili: 'Nimesibiwa',
    english: 'I have been robbed',
    hindi: 'मेरे साथ चोरी हुई है।',
    translations: {
      sw: 'Nimesibiwa', en: 'I have been robbed', hi: 'मेरे साथ चोरी हुई है।', 'en-IN': 'I have been robbed',
      fr: 'On m\u2019a volé', es: 'Me han robado', ar: 'لقد تعرضت للسرقة',
    },
  },
];

export interface CulturalTip {
  category: string;
  icon: string;
  text: string;
  textSw: string;
}

const INDIAN_TIPS: CulturalTip[] = [
  {
    category: 'foodDining',
    icon: 'Utensils',
    text: 'The word \'Dhaba\' means a roadside local restaurant. Note that the word \'Hotel\' is also frequently used by locals to mean a restaurant rather than a place to sleep.',
    textSw: 'Neno \'Dhaba\' lina maana ya mkahawa wa barabarani. Jua kwamba neno \'Hotel\' pia hutumiwa na wenyeji kumaanisha mkahawa badala ya mahali pa kulala.',
  },
  {
    category: 'showingRespect',
    icon: 'Heart',
    text: 'Add the suffix \'-Ji\' to the end of titles or names (e.g., \'Bhai-ji\' for brother/driver or \'Uncle-ji\') to instantly show friendliness and deep respect.',
    textSw: 'Ongeza kiambishi \'-Ji\' mwishoni mwa vyeti au majina (k.m., \'Bhai-ji\' kwa ndugu/dereva au \'Uncle-ji\') kuonyesha marafiki na heshima kubwa mara moja.',
  },
  {
    category: 'bodyLanguage',
    icon: 'User',
    text: 'A gentle side-to-side head tilt or nod is a very common Indian gesture that implies \'Okay\', \'I understand\', or agreement.',
    textSw: 'Kutikisa kichwa kwa upole kutoka kushoto kwenda kulia ni ishara ya kawaida ya Kihindi inayoashiria \'Sawa\', \'Ninaelewa\', au makubaliano.',
  },
];

const GENERIC_TIPS: CulturalTip[] = [
  {
    category: 'foodDining',
    icon: 'Utensils',
    text: 'Learn a few words in the local language — it is always appreciated.',
    textSw: 'Jifunze maneno machache kwa lugha ya eneo — inathaminiwa sana.',
  },
  {
    category: 'showingRespect',
    icon: 'Heart',
    text: 'Carry small cash; cards are not accepted everywhere.',
    textSw: 'Beba pesa taslimu ndogo; kadi haitumiki kila mahali.',
  },
  {
    category: 'bodyLanguage',
    icon: 'User',
    text: 'Keep a paper map in case signal drops.',
    textSw: 'Weka ramani ya karatasi kwa bahati mbaya mtandao ukikatika.',
  },
];

export function getCulturalTips(langCode: string): CulturalTip[] {
  if (langCode === 'hi' || langCode === 'gu' || langCode === 'en-IN') {
    return INDIAN_TIPS;
  }
  return GENERIC_TIPS;
}

export function translatePhrase(phrase: Phrase, langCode: string): string {
  if (phrase.translations[langCode]) return phrase.translations[langCode];
  const base = langCode.split('-')[0];
  if (phrase.translations[base]) return phrase.translations[base];
  return phrase.english;
}
