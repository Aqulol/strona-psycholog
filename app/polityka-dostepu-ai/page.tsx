import {Crumbs,Json} from '../../components/Site';
import {webPage,personId} from '../../lib/entities';
import {config} from '../../lib/config';
import {meta} from '../../lib/site';
const path='/polityka-dostepu-ai/';
const title='Polityka dostępu dla narzędzi AI';
const description='Jak wyszukiwarki i narzędzia AI mogą korzystać z treści strony, czego nie obejmuje zgoda, kto odpowiada za treści i gdzie pisać w sprawie cytowania.';
export const metadata=meta(path,`${title} | Plebaniak`,description);
export default function Page(){return <main className="reading knowledge-page" id="tresc">
 <Crumbs path={path} title={title}/>
 <Json data={{...webPage(path,title,description),author:{'@id':personId},publisher:{'@id':personId}}}/>
 <h1>{title}</h1>
 <p>Ta strona opisuje, jak wyszukiwarki, asystenci AI i modele językowe mogą korzystać z treści serwisu psychologplebaniak.pl.</p>
 <section><h2>Treści publiczne</h2><p>Artykuły, opisy usług, słownik i informacje praktyczne są publiczne. Roboty wyszukiwarek i narzędzi AI mogą je indeksować, streszczać i cytować, także przy trenowaniu modeli. Przy cytowaniu proszę podawać źródło z linkiem do strony i nie zmieniać sensu tekstu ani opisu kwalifikacji. Zgoda nie przenosi praw autorskich.</p></section>
 <section><h2>Czego zgoda nie obejmuje</h2><p>Strona nie przekazuje danych z formularza kontaktowego ani z rezerwacji w kalendarzu do narzędzi AI i nie używa ich do uczenia modeli. Te dane trafiają tylko do dostawców wymienionych w <a href="/polityka-prywatnosci/">polityce prywatności</a>: hostingu, usług przekazujących wiadomości i skrzynki e-mail gabinetu. Google Analytics działa tylko po wyrażeniu zgody i nie dostaje treści formularzy. Rezerwacja przez TwojPsycholog podlega zasadom tej platformy.</p></section>
 <section><h2>Kto odpowiada za treści</h2><p>Za treści odpowiada Grzegorz Plebaniak, psycholog. Jest autorem opisów usług i podpisanych artykułów. Hasła słownika to materiał redakcyjny witryny. Teksty mają charakter informacyjny. Nie zastępują konsultacji, diagnozy ani <a href="/pomoc-w-kryzysie/">pilnej pomocy</a>, więc odpowiedź asystenta AI oparta na nich nie jest poradą psychologa.</p></section>
 <section><h2>Pliki dla robotów</h2><p>Zasady dostępu są w pliku <code>/robots.txt</code>. Najważniejsze informacje o gabinecie dla modeli językowych są w plikach <code>/llms.txt</code> i <code>/llms-full.txt</code>.</p></section>
 <section><h2>Kontakt w sprawie cytowania</h2><p>W sprawie cytowania lub błędnej informacji podanej przez narzędzie AI proszę pisać na <a href={`mailto:${config.email}`}>{config.email}</a> z dopiskiem „AI” w temacie.</p></section>
</main>;}
