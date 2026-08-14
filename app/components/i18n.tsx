"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "si" | "ta";

type Dict = Record<string, { en: string; si: string; ta: string }>;

export const dict: Dict = {
  navScanner: { en: "AI Food Scanner", si: "AI ආහාර ස්කෑනරය", ta: "AI உணவு ஸ்கேனர்" },
  navFridge: { en: "Fridge", si: "ශීතකරණය", ta: "குளிர்சாதனப்பெட்டி" },
  navFeatures: { en: "Features", si: "විශේෂාංග", ta: "அம்சங்கள்" },
  navDashboard: { en: "Dashboard", si: "පුවරුව", ta: "டாஷ்போர்டு" },
  navResearch: { en: "Research", si: "පර්යේෂණ", ta: "ஆராய்ச்சி" },
  navLanguages: { en: "Languages", si: "භාෂා", ta: "மொழிகள்" },

  heroEyebrow: { en: "Built for real kitchens", si: "සැබෑ මුළුතැන්ගෙවල් සඳහා", ta: "உண்மையான சமையலறைகளுக்காக" },
  heroHeadline1: { en: "Know before it", si: "එය කලින්", ta: "அது கெட்டுப் போவதற்கு" },
  heroHeadlineEm: { en: "spoils.", si: "නරක් වේ දැනගන්න.", ta: "முன் தெரிந்து கொள்ளுங்கள்." },
  heroSub: {
    en: "Scan your produce and get an instant AI-predicted freshness and disease read. Less waste, more meals.",
    si: "ඔබේ එළවළු/පලතුරු ස්කෑන් කර, AI මගින් නැවුම්බව සහ රෝග තත්ත්වය ක්ෂණිකව දැනගන්න.",
    ta: "உங்கள் காய்கறி/பழத்தை ஸ்கேன் செய்து, AI மூலம் புத்துணர்ச்சி மற்றும் நோய் நிலையை உடனடியாக அறியுங்கள்.",
  },
  ctaScan: { en: "Scan Food", si: "ස්කෑන් කරන්න", ta: "ஸ்கேன் செய்யவும்" },
  ctaHow: { en: "How it works", si: "එය ක්‍රියා කරන ආකාරය", ta: "இது எப்படி வேலை செய்கிறது" },

  scanTag: { en: "AI Food Scanner", si: "AI ආහාර ස්කෑනරය", ta: "AI உணவு ஸ்கேனர்" },
  scanHeadline: {
    en: "Know what's safe to eat, before you eat it.",
    si: "ආහාරයට ගැනීමට පෙර, එය ආරක්ෂිතදැයි දැනගන්න.",
    ta: "சாப்பிடுவதற்கு முன், அது பாதுகாப்பானதா என அறியுங்கள்.",
  },

  featuresTag: { en: "App Features", si: "යෙදුමේ විශේෂාංග", ta: "செயலி அம்சங்கள்" },
  featuresHeadline: {
    en: "Everything the app does, end to end.",
    si: "යෙදුම කරන සියල්ල, එකෙන් එක.",
    ta: "செயலி செய்யும் அனைத்தும், முழுமையாக.",
  },

  timelineTag: { en: "Spoilage prediction", si: "නරක්වීම පුරෝකථනය", ta: "கெடுதல் முன்னறிவிப்பு" },
  timelineHeadline: {
    en: "Every item on a timeline, not a guess.",
    si: "සෑම අයිතමයක්ම කාල රේඛාවක, අනුමානයක් නොවේ.",
    ta: "ஒவ்வொரு பொருளும் காலவரிசையில், யூகம் அல்ல.",
  },

  langTag: { en: "Multi-language", si: "බහු-භාෂා", ta: "பல மொழி" },
  langHeadline: {
    en: "Every button, alert, and label — in the language of the household.",
    si: "සෑම බොත්තමක්ම, ඇඟවීමක්ම, ලේබලයක්ම — නිවසේ භාෂාවෙන්.",
    ta: "ஒவ்வொரு பொத்தானும், எச்சரிக்கையும், லேபிளும் — வீட்டு மொழியில்.",
  },

  dashTag: { en: "Dashboard", si: "පුවරුව", ta: "டாஷ்போர்டு" },
  dashHeadline: { en: "The whole pantry, at a glance.", si: "සම්පූර්ණ ආහාර ගබඩාව එක් බැල්මකින්.", ta: "முழு சேமிப்பையும் ஒரு பார்வையில்." },

  recipesTag: { en: "Smart Recipe Suggestion", si: "බුද්ධිමත් වට්ටෝරු යෝජනා", ta: "ஸ்மார்ட் சமையல் பரிந்துரை" },
  recipesHeadline: {
    en: "What's about to turn becomes tonight's dinner.",
    si: "නරක් වීමට ආසන්න දේ අද රැයේ රාත්‍රී ආහාරය බවට පත් වේ.",
    ta: "கெட்டுப் போகும் தருவாயில் உள்ளது இன்று இரவு உணவாகிறது.",
  },

  wasteTag: { en: "Food Waste Tracking System", si: "ආහාර නාස්ති ලුහුබැඳීමේ පද්ධතිය", ta: "உணவு வீண் கண்காணிப்பு அமைப்பு" },
  wasteHeadline: { en: "Waste, trending down and visible.", si: "නාස්තිය පහත වැටෙමින්, දෘශ්‍යමානව.", ta: "வீண் குறைந்து, தெரியும் வகையில்." },

  familyTag: { en: "Family Sharing Mode", si: "පවුල් බෙදාගැනීමේ ප්‍රකාරය", ta: "குடும்ப பகிர்வு பயன்முறை" },
  familyHeadline: { en: "One pantry, everyone in the house.", si: "එක් ගබඩාවක්, නිවසේ සියල්ලන්ටම.", ta: "ஒரு சேமிப்பு, வீட்டில் அனைவருக்கும்." },

  emotionTag: { en: "Emotion-Based Smart Notifications", si: "හැඟීම් පදනම් කරගත් දැනුම්දීම්", ta: "உணர்வு அடிப்படையிலான அறிவிப்புகள்" },
  emotionHeadline: {
    en: "Three tones, matched to how urgent it actually is.",
    si: "ස්වර තුනක්, හදිසි බව අනුව ගැලපේ.",
    ta: "மூன்று தொனிகள், அவசரத்திற்கு ஏற்ப.",
  },

  weatherTag: { en: "Weather-Based Spoilage Prediction", si: "කාලගුණය මත පදනම් වූ නරක්වීම", ta: "வானிலை அடிப்படையிலான கெடுதல் முன்னறிவிப்பு" },
  weatherHeadline: { en: "Today's heat changes today's shelf life.", si: "අද උෂ්ණත්වය අද රාක්ක කාලය වෙනස් කරයි.", ta: "இன்றைய வெப்பம் இன்றைய அடுக்கு ஆயுளை மாற்றுகிறது." },

  moreTag: { en: "More attractive features", si: "තවත් විශේෂාංග", ta: "மேலும் அம்சங்கள்" },
  moreHeadline: { en: "The rest of the toolkit.", si: "මෙවලම් කට්ටලයේ ඉතිරි කොටස.", ta: "மீதமுள்ள கருவித்தொகுப்பு." },

  diseaseTag: { en: "Produce Disease Detector", si: "රෝග හඳුනාගැනීමේ මෙවලම", ta: "நோய் கண்டறியும் கருவி" },
  diseaseHeadline: { en: "Not just spoiled — what's actually causing it.", si: "නරක් වීම පමණක් නොව — ඊට හේතුව.", ta: "வெறும் கெடுதல் அல்ல — உண்மையான காரணம்." },

  localTag: { en: "Sri Lankan Food Category", si: "ශ්‍රී ලාංකික ආහාර වර්ග", ta: "இலங்கை உணவு வகை" },
  localHeadline: { en: "Local food knowledge, not a generic database.", si: "පොදු දත්ත ගබඩාවක් නොව, දේශීය ආහාර දැනුම.", ta: "பொதுவான தரவுத்தளம் அல்ல, உள்ளூர் உணவு அறிவு." },

  impactTag: { en: "Impact So Far", si: "මෙතෙක් බලපෑම", ta: "இதுவரையான தாக்கம்" },
  impactHeadline: { en: "Numbers that move when you scroll to them.", si: "ඔබ අනුචලනය කරන විට චලනය වන සංඛ්‍යා.", ta: "நீங்கள் உருட்டும் போது நகரும் எண்கள்." },

  testiTag: { en: "What People Say", si: "මිනිසුන් පවසන දේ", ta: "மக்கள் என்ன சொல்கிறார்கள்" },
  testiHeadline: { en: "Households already cutting down on waste.", si: "දැනටමත් නාස්තිය අඩු කරන නිවාස.", ta: "ஏற்கனவே வீணை குறைக்கும் குடும்பங்கள்." },

  faqTag: { en: "FAQ", si: "නිතර අසන ප්‍රශ්න", ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்" },
  faqHeadline: { en: "Before you ask.", si: "ඔබ අසන්නට පෙර.", ta: "நீங்கள் கேட்பதற்கு முன்." },

  ftimelineTag: { en: "Food Freshness Timeline", si: "ආහාර නැවුම්බව කාල රේඛාව", ta: "உணவு புத்துணர்ச்சி காலவரிசை" },
  ftimelineHeadline: { en: "From the market to the plate, visualized.", si: "වෙළඳපොළේ සිට පිඟානට, දෘශ්‍යමානව.", ta: "சந்தையிலிருந்து தட்டு வரை, காட்சிப்படுத்தப்பட்டது." },

  fridgeTag: { en: "Digital Twin Fridge", si: "ඩිජිටල් ට්වින් ශීතකරණය", ta: "டிஜிட்டல் ட்வின் குளிர்சாதனப்பெட்டி" },
  fridgeHeadline: {
    en: "Drag food between shelves — just like the real thing.",
    si: "රාක්ක අතර ආහාර ඇදගෙන යන්න — සැබෑ දේ මෙන්ම.",
    ta: "அலமாரிகளுக்கு இடையே உணவை இழுக்கவும் — உண்மையானது போலவே.",
  },

  useFirstTag: { en: "Use First", si: "පළමුව භාවිතා කරන්න", ta: "முதலில் பயன்படுத்தவும்" },
  useFirstHeadline: { en: "What needs attention, automatically sorted.", si: "අවධානය අවශ්‍ය දේ, ස්වයංක්‍රීයව වර්ග කර ඇත.", ta: "கவனம் தேவைப்படுவது, தானாக வரிசைப்படுத்தப்பட்டது." },

  reportTag: { en: "AI Weekly Kitchen Report", si: "AI සතිපතා මුළුතැන්ගෙයි වාර්තාව", ta: "AI வாராந்திர சமையலறை அறிக்கை" },
  reportHeadline: { en: "One summary, every Sunday.", si: "සෑම ඉරිදාවකම එක් සාරාංශයක්.", ta: "ஒவ்வொரு ஞாயிற்றுக்கிழமையும் ஒரு சுருக்கம்." },

  researchTag: { en: "Research Mode", si: "පර්යේෂණ ප්‍රකාරය", ta: "ஆராய்ச்சி முறை" },
  researchHeadline: {
    en: "Every scan logged, for the report that comes after the app.",
    si: "සෑම ස්කෑනයක්ම වාර්තා කර ඇත.",
    ta: "ஒவ்வொரு ஸ்கேனும் பதிவு செய்யப்படுகிறது.",
  },

  finalHeadline: { en: "Built for households. Ready for a semester project.", si: "නිවාස සඳහා. සෙමිස්ටර් ව්‍යාපෘතියක් සඳහා සූදානම්.", ta: "வீடுகளுக்காக. செமஸ்டர் திட்டத்திற்கு தயார்." },
};

type I18nContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict) => string;
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (key: keyof typeof dict) => dict[key]?.[lang] ?? String(key);
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
