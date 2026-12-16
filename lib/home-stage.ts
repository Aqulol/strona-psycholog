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

const set = (name: string, widths: number[]) => widths.map(w => `/images/responsive/${name}-${w}.webp ${w}w`).join(', ');

export const stageViews: StageView[] = [
  {
    src: '/images/responsive/scena-portret-720.webp', srcSet: set('scena-portret', [480, 720, 1024]), width: 1024, height: 1280,
    alt: 'Grzegorz Plebaniak, psycholog i psychoterapeuta we Wrocławiu', caption: 'Grzegorz Plebaniak',
    focus: '45% 28%', pan: [-1, 0],
  },
  {
    src: '/images/responsive/scena-portret2-684.webp', srcSet: set('scena-portret2', [480, 684]), width: 684, height: 855,
    alt: 'Grzegorz Plebaniak, psycholog', caption: 'Psycholog, psychoterapeuta',
    focus: '50% 30%', pan: [1, -.3],
  },
];

// Który kadr stoi za którym rozdziałem strony głównej.
export const HOME_VIEW = { hero: 0, help: 0, consult: 1, method: 1, about: 1 } as const;
