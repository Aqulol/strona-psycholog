
export const metadata = {
  robots: { index: false, follow: true },
  title: 'Nie ma takiej strony (404)',
  description:
    'Nie znaleźliśmy tej strony. Adres mógł się zmienić. Proszę wrócić na stronę główną lub zajrzyj na bloga gabinetu psychologicznego we Wrocławiu.',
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
          <h1 className="mt-5 text-5xl leading-tight text-accent md:text-6xl">Tej strony nie ma</h1>
          <p className="my-7 text-lg leading-8 text-ink/80">
            Adres mógł się zmienić, a strona mogła zostać przeniesiona. Może Pan/Pani wrócić na stronę główną albo przejść do bloga.
          </p>
          <div className="flex flex-wrap gap-3 lg:gap-4">
            <a
              href="/"
              className="rounded bg-accent px-6 py-3.5 text-base font-medium text-paper transition-colors hover:bg-accent/80"
            >
              Strona główna
            </a>
            <a
              href="/blog/"
              className="rounded border border-accent px-6 py-3.5 text-base font-medium text-accent transition-colors hover:bg-accent/5"
            >
              Artykuły na blogu
            </a>
          </div>
        </div>
      </main>

    </>
  );
}
