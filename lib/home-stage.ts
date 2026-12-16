// Zdjęcia sceny na stronie głównej (components/ScrollStage.tsx).
// Kolejność = kolejność przejść przy przewijaniu. Rozdział tekstu wskazuje zdjęcie przez data-view.
// Tylko prawdziwe zdjęcia (bez stocku i AI). Zdjęcia gabinetu dopisuje się tutaj i w HOME_VIEW.
export type StageView = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  // Punkt ostrości kadru (object-position) i kierunek powolnego przesunięcia, gdy zdjęcie jest na ekranie.
  focus: string;
  pan: [number, number];
};

// Wpis: { src, srcSet: '/images/responsive/<nazwa>-<szer>.webp <szer>w, ...', width, height, alt, caption, focus, pan }.
// Pusto do czasu nowych zdjęć gabinetu (decyzja 16.12.2026). Bez zdjęć strona główna ma jedną kolumnę tekstu.
export const stageViews: StageView[] = [];

// Który kadr stoi za którym rozdziałem strony głównej.
export const HOME_VIEW = { hero: 0, help: 0, consult: 1, method: 1, about: 1 } as const;
