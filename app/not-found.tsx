
export const metadata = {
  robots: { index: false, follow: true },
  title: '404 - strona nie istnieje',
  description:
    'Nie znaleźliśmy tej strony. Adres mógł się zmienić - wróć na stronę główną lub zajrzyj na bloga gabinetu psychologicznego we Wrocławiu.',
};

/**
 * Strona 404 - spokojny komunikat w stylu serwisu (krem, zieleń, złoto),
 * z tym samym nagłówkiem i stopką co pozostałe podstrony.
 * W eksporcie statycznym Next generuje z niej out/404.html.
 */
export default function NotFound() {
  return (
    <>

      <main id="tresc" className="section bg-paper">
        <div className="container max-w-2xl">
          <p className="eyebrow">Błąd 404</p>
          <h1 className="mt-5 text-5xl leading-tight text-navy md:text-6xl">Tej strony nie ma</h1>
          <p className="my-7 text-lg leading-8 text-ink/80">
            Adres mógł się zmienić, a strona mogła zostać przeniesiona. Może Pan/Pani wrócić na stronę główną albo przejść do bloga.
          </p>
          <div className="flex flex-wrap gap-3 lg:gap-4">
            <a
              href="/"
              className="rounded bg-navy px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-navy/90"
            >
              Strona główna
            </a>
            <a
              href="/blog/"
              className="rounded border border-navy px-6 py-3.5 text-base font-medium text-navy transition-colors hover:bg-navy/5"
            >
              Artykuły na blogu
            </a>
          </div>
        </div>
      </main>

    </>
  );
}
