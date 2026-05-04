export type Lang = "te" | "en";

const dict = {
  enter:        { te: "కథలోకి ప్రవేశించండి", en: "Enter the Story" },
  scrollHint:   { te: "క్రిందికి స్క్రోల్ చేయండి", en: "Scroll to begin" },
  invocation:   { te: "శ్రీ గణేశాయ నమః", en: "Sri Ganeshaya Namah" },
  brideLabel:   { te: "వధువు", en: "Bride" },
  groomLabel:   { te: "వరుడు", en: "Groom" },
  date:         { te: "శుభ తేదీ · శుభ సమయం", en: "Auspicious Date & Time" },
  share:        { te: "భాగస్వామ్యం", en: "Share" },
  download:     { te: "డౌన్‌లోడ్", en: "Download" },
  music:        { te: "సంగీతం", en: "Music" },
  blessings:    { te: "మీ ఆశీస్సుల కోసం వేచి ఉన్నాము", en: "With your blessings, we begin our journey" },
};

export function t(key: keyof typeof dict, lang: Lang) {
  return dict[key][lang];
}
