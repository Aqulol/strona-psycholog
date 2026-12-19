import RelatedContent from './RelatedContent';
import ReadingTime from './ReadingTime';
import ArticleByline from './ArticleByline';
import { Crumbs, Json } from './Site';
import { contextLinks } from '../lib/context-links';
import { readingMinutes } from '../lib/reading-time';
import { articleJsonLd } from '../lib/articleJsonLd';
import { formatPublicationDate, standalonePublication } from '../lib/blog-publication';
import { standaloneArticles, type StandaloneArticle as Article, type StandaloneSlug } from '../lib/standalone-articles';
import { blogPath, domain } from '../lib/site';

export default function StandaloneArticle({ slug }: { slug: StandaloneSlug }) {
  const a: Article = standaloneArticles[slug];
  const { description, published } = standalonePublication[slug];
  const path = blogPath(slug);
  const reading = <ReadingTime minutes={readingMinutes(a.body)}/>;
  const ld = articleJsonLd({ headline: a.headline, description, slug, datePublished: published, dateModified: a.updated, image: domain + '/og-image.png', faq: a.faq });
  return (
    <>
      <main id="tresc" className="container section max-w-3xl article-editorial">
        <Crumbs path={path} title={a.headline}/>
        <h1 className="mt-8 text-5xl leading-tight text-accent md:text-6xl">{a.headline}</h1>
        <ArticleByline/>
        <p className="mt-4 text-sm text-ink/70">{a.updated
          ? <>Opublikowano <time dateTime={published}>{formatPublicationDate(published)}</time> · Zaktualizowano <time dateTime={a.updated}>{formatPublicationDate(a.updated)}</time> {reading}</>
          : a.timeTag
            ? <><time dateTime={published}>{formatPublicationDate(published)}</time> {reading}</>
            : <>{`${formatPublicationDate(published)} `}{reading}</>}</p>
        {contextLinks(path, a.body)}
        {a.after}
        {a.related && <RelatedContent path={path}/>}
      </main>
      <Json data={ld}/>
    </>
  );
}
