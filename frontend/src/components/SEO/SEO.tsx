import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, type Lang } from '../Landing/landingContent';
import { isLocalized, PREFIXED, publicAddress } from '../../locale/addresses';
import { htmlLang } from '../../locale/core';

/**
 * Head tags for one page: title, description, robots, canonical, hreflang
 * alternates, Open Graph / Twitter cards and optional JSON-LD.
 *
 * The public pages are pre-rendered at build time (scripts/prerender.mjs), so
 * everything emitted here is present in the HTML that search engines and
 * social networks download — not only after JavaScript runs.
 *
 *   <SEO lang="fr" path="/fr/" title="…" description="…" alternates={{ en: '/', fr: '/fr/' }} jsonLd={graph} />
 *   <SEO title="Sign in — Learn French with Natives" path="/login" noindex />
 */
interface SEOProps {
  lang?: Lang;
  title: string;
  description: string;
  /** Canonical path of this page, e.g. "/" or "/fr/". */
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** Same page in other languages (hreflang). The first entry is also x-default. Hindi and Punjabi are added by themselves (locale/addresses.ts). */
  alternates?: Partial<Record<Lang, string>>;
  jsonLd?: object;
  /** LCP image to preload (responsive). */
  preloadImage?: { href: string; srcSet?: string; sizes?: string; type?: string };
}

const OG_IMAGE = `${SITE_URL}/assets/og-image-v2.jpg`;
const OG_LOCALE: Record<string, string> = { en: 'en_CA', fr: 'fr_CA', hi: 'hi_IN', pa: 'pa_IN' };

const SEO: React.FC<SEOProps> = ({
  lang = 'en', title, description, path = '/', image = OG_IMAGE, imageAlt = 'Learn French with Natives',
  type = 'website', noindex = false, alternates, jsonLd, preloadImage,
}) => {
  // A page read in Hindi or Punjabi is itself (/hi/…) when it has an address in that language, the English page otherwise.
  const shown = htmlLang(lang);
  const canonical = `${SITE_URL}${publicAddress(path)}`;
  const resolvedImage = /^https?:\/\//.test(image) ? image : `${SITE_URL}${image}`;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const alt: [string, string][] = Object.entries(alternates ?? {});
  if (alternates?.en && isLocalized(alternates.en)) for (const code of PREFIXED) alt.push([code, publicAddress(alternates.en, code)]);
  /** The language of the address: a page without a Hindi address is, for the others, the English page. */
  const own = publicAddress(path) === path ? lang : shown;
  return (
    <Helmet>
      <html lang={shown} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      {/* A page kept out of the index has no preferred address to declare. */}
      {!noindex && <link rel="canonical" href={canonical} />}
      {alt.map(([code, p]) => <link key={code} rel="alternate" hrefLang={code} href={`${SITE_URL}${p}`} />)}
      {alt.length > 0 && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${alt[0][1]}`} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Learn French with Natives" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:locale" content={OG_LOCALE[own]} />
      {alt.filter(([l]) => l !== own).map(([l]) => <meta key={l} property="og:locale:alternate" content={OG_LOCALE[l]} />)}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {preloadImage && (
        <link rel="preload" as="image" href={preloadImage.href} imageSrcSet={preloadImage.srcSet} imageSizes={preloadImage.sizes} type={preloadImage.type} fetchPriority="high" />
      )}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default SEO;
