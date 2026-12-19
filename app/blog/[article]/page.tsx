import RelatedContent from '../../../components/RelatedContent';
import { services } from '../../../lib/services';
import { contextLinks } from '../../../lib/context-links';
import ReadingTime from '../../../components/ReadingTime';
import { blogReadingMinutes, generatedArticles } from '../../../lib/blog-content';
import BlogReading from '../../../components/BlogReading';
import { topicPath } from '../../../lib/help-topics';
import { notFound } from 'next/navigation';
import { articleJsonLd } from '../../../lib/articleJsonLd';
import ArticleByline from '../../../components/ArticleByline';
import { blogPath, domain, meta, paths } from '../../../lib/site';
import { formatPublicationDate, standalonePublication } from '../../../lib/blog-publication';
import { isStandalone, standaloneArticles, type StandaloneArticle as Standalone } from '../../../lib/standalone-articles';
import StandaloneArticle from '../../../components/StandaloneArticle';
import { Crumbs, Json, SeeAlso } from '../../../components/Site';

type Props = { params: Promise<{ article: string }> };
const consultationLinks: Record<string, [string,string]> = {
  samotnosc: [topicPath('samotnosc'), 'jak rozmawiam o samotności na konsultacji'],
  'poczucie-wlasnej-wartosci': [topicPath('niska-samoocena'), 'jak wygląda konsultacja dotycząca samooceny'],
};
export const dynamicParams = false;
export function generateStaticParams() { return [...Object.keys(standaloneArticles), ...generatedArticles.map(a => a.slug)].map(article => ({ article })); }
async function getPage(params: Props['params']) {
  const { article } = await params;
  const a = generatedArticles.find(p => p.slug === article);
  if (!a) notFound();
  return { a, path: blogPath(article) };
}
export async function generateMetadata({ params }: Props) {
  const { article } = await params;
  if (isStandalone(article)) {
    const { description, published } = standalonePublication[article];
    const { title, updated }: Standalone = standaloneArticles[article];
    const metadata = meta(blogPath(article), title, description, true);
    return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const, publishedTime: published, ...(updated ? { modifiedTime: updated } : {}) } };
  }
  const { a, path } = await getPage(params);
  const metadata = meta(path, a.title, a.description, true);
  return a.published ? { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const, publishedTime: a.published } } : metadata;
}
export default async function Page({ params }: Props) {
  const { article } = await params;
  if (isStandalone(article)) return <StandaloneArticle slug={article}/>;
  const { a, path } = await getPage(params);
  const date = a.published && formatPublicationDate(a.published);
  const body = contextLinks(path,a.body);
  const editorialByline = 'editorialByline' in a && a.editorialByline === true;
  const linkLabel = 'linkLabel' in a ? a.linkLabel : undefined;
  const consultation = consultationLinks[a.slug];
  return <main id="tresc" className="reading article-editorial">
    <Crumbs path={path} title={a.title}/>
    <article>
      <h1>{a.h1}</h1>
      {editorialByline ? <p>Materiał redakcyjny witryny{!date && <> · <ReadingTime minutes={blogReadingMinutes(a.slug)}/></>}</p> : <ArticleByline minutes={date ? undefined : blogReadingMinutes(a.slug)}/>}
      {date && <p>Opublikowano: <time dateTime={a.published}>{date}</time> <ReadingTime minutes={blogReadingMinutes(a.slug)}/></p>}
      <Json data={articleJsonLd({ slug: a.slug, headline: a.h1, description: a.description, image: domain + '/og-image.png', datePublished: a.published, editorialByline })}/>
      {body}
      {consultation && <p className="mt-6">Jeśli temat dotyczy Pana/Pani sytuacji, można przeczytać, <a href={consultation[0]}>{consultation[1]}</a>.</p>}
      {a.slug === 'tfp-dla-kogo' && <p>Na pytanie, jak ocenia się funkcjonowanie osobowości, odpowiadam osobno w opisie <a data-context-link href={services.personality.href}>diagnozy osobowości</a>. Sama ocena nie przesądza, czy proponowana psychoterapia będzie odpowiednia.</p>}
      <BlogReading slug={a.slug}/>
      {linkLabel && <p><a href={a.link}>{linkLabel}</a>.</p>}
    </article>
    <RelatedContent path={path}/>
    <SeeAlso currentPath={path} links={[...(!linkLabel ? [[a.link, editorialByline ? 'Jak wygląda pomoc dla młodzieży od 15. roku życia' : a.slug === 'adhd-u-doroslych' ? 'Diagnoza ADHD we Wrocławiu' : a.sections ? 'Więcej o tym, jak pracuję' : 'Psychoterapia indywidualna dorosłych'] as [string,string]] : []), [paths.faq, 'Pytania przed konsultacją']]}/>
  </main>;
}
