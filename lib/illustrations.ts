// Autorskie ilustracje redakcyjne (scripts/generate-illustrations.py).
// Jedna ilustracja = jedna metafora = jedna podstrona. Zasady: docs/BIBLIOTEKA-MEDIOW.md.
export const illustrations = {
  home: {file: 'relacja', alt: 'Ilustracja: dwa otwarte okręgi zachodzą na siebie, a ich wspólna część jest wypełniona granatem. Symbol relacji, w której powstaje wspólna przestrzeń.'},
  method: {file: 'wzorzec', alt: 'Ilustracja: linia zatacza kilka podobnych pętli, a przy ostatniej zmienia kierunek. Symbol rozpoznawania powtarzających się wzorców.'},
  tfp: {file: 'przeniesienie', alt: 'Ilustracja: niewielki kształt rzucony na płaszczyznę pojawia się na niej powiększony i zmieniony. Symbol przeniesienia dawnych doświadczeń na obecne relacje.'},
  adults: {file: 'granice', alt: 'Ilustracja: dwie formy oddzielone linią z przerwą, przez którą biegnie łącząca je nić. Symbol granic, które pozwalają na bliskość.'},
  youth: {file: 'tozsamosc', alt: 'Ilustracja: rząd kształtów, które od rozproszonych fragmentów przechodzą w spójną formę. Symbol kształtowania się tożsamości.'},
  online: {file: 'odleglosc', alt: 'Ilustracja: dwa odległe okna połączone jedną cienką linią. Symbol kontaktu na odległość.'},
  consult: {file: 'porzadek', alt: 'Ilustracja: rozrzucone kreski stopniowo układają się w równe linie. Symbol porządkowania bieżących trudności.'},
  contact: {file: 'prog', alt: 'Ilustracja: uchylone drzwi, zza których na podłogę pada smuga światła. Symbol pierwszego kroku.'},
} as const;

export type IllustrationKey = keyof typeof illustrations;
export const hasIllustration = (key: string): key is IllustrationKey => key in illustrations;
