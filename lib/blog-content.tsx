import {patientArticles} from './patient-articles';
import {expertArticles} from './expert-articles';
import { adhdArticle } from './adhd-article';
import type { ReactNode } from 'react';
import { LonelinessArticle, SelfWorthArticle } from '../components/FeatureArticleContent';
import { editorial } from './editorial';
import { featureArticles } from './feature-articles';
import { readingMinutes } from './reading-time';
import { firstPublication } from './blog-publication';
import { paths } from './site';
import { standaloneArticles } from './standalone-articles';

const features = {
  samotnosc: LonelinessArticle,
  'poczucie-wlasnej-wartosci': SelfWorthArticle,
};

const articleList = [
  ...expertArticles,
  ...patientArticles,
  adhdArticle,
  ...featureArticles.map(article => ({ ...article, sections: undefined, link: paths.adults, body: features[article.slug]() })),
  ...editorial.flatMap(article => article.slug && article.sections ? [{
    ...article, slug: article.slug, published: undefined,
    body: article.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>),
  }] : []),
];

// Articles without their own date get the date they were first added to the site (git history).
export const generatedArticles = articleList.map(article => ({ ...article, published: article.published ?? firstPublication[article.slug as keyof typeof firstPublication] }));

const bodies = new Map<string, ReactNode>([
  ...Object.entries(standaloneArticles).map(([slug, { body }]): [string, ReactNode] => [slug, body]),
  ...generatedArticles.map(({ slug, body }): [string, ReactNode] => [slug, body]),
]);

export function blogReadingMinutes(slug: string) {
  if (!bodies.has(slug)) throw new Error(`Missing blog content for: ${slug}`);
  return readingMinutes(bodies.get(slug));
}

