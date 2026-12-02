import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { ARTICLES, formatDate, getArticle } from "@/content/articles";
import { OG_IMAGE, absUrl, breadcrumbSchema, organizationSchema, pageMetadata } from "@/lib/seo";
import { CtaBand, JsonLd, PageHeader } from "@/components/Blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const a = getArticle((await params).slug);
  return a
    ? pageMetadata({ title: a.title, description: a.excerpt, path: `/articles/${a.slug}/`, type: "article", publishedTime: a.date })
    : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/articles/${a.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: a.title,
            description: a.excerpt,
            datePublished: a.date,
            dateModified: a.date,
            image: absUrl(OG_IMAGE.url),
            mainEntityOfPage: absUrl(path),
            author: { "@type": "Organization", name: site.brand, url: absUrl("/") },
            publisher: { "@id": absUrl("/#organization") },
          },
          breadcrumbSchema([["Home", "/"], ["Articles", "/articles/"], [a.title, path]]),
        ]}
      />
      <PageHeader
        title={a.title}
        lead={`${formatDate(a.date)} · ${a.read} min read · By the ${site.brand} team`}
        crumbs={[["Home", "/"], ["Articles", "/articles/"], [a.title, path]]}
      />
      <section className="section">
        <article className="container narrow prose" dangerouslySetInnerHTML={{ __html: a.body }} />
      </section>
      <CtaBand />
    </>
  );
}
