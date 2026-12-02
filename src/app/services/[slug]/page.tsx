import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { SERVICES, getService } from "@/content/services";
import { absUrl, breadcrumbSchema, organizationSchema, pageMetadata, phoneHref } from "@/lib/seo";
import { CtaBand, JsonLd, PageHeader } from "@/components/Blocks";
import Icon from "@/components/Icon";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMetadata({ title: s.title, description: s.short, path: `/services/${s.slug}/` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.title,
            description: s.short,
            url: absUrl(path),
            provider: { "@id": absUrl("/#organization") },
            areaServed: "Worldwide",
          },
          breadcrumbSchema([["Home", "/"], ["Services", "/services/"], [s.title, path]]),
        ]}
      />
      <PageHeader title={s.title} lead={s.short} crumbs={[["Home", "/"], ["Services", "/services/"], [s.title, path]]} />

      <section className="section">
        <div className="container service-layout">
          <div>
            {s.intro.map((p) => <p className="lead" key={p}>{p}</p>)}
            <h2 className="h3">What&apos;s included</h2>
            <ul className="checklist">
              {s.includes.map((i) => <li key={i}><Icon name="check" />{i}</li>)}
            </ul>
          </div>
          <aside className="quote-box">
            <h2 className="h3">Get a free quote</h2>
            <p>Every trip is different, so we price each one individually. Quotes are itemised, free and without obligation.</p>
            <Link className="btn btn-primary btn-block" href={`/contact/?service=${s.slug}`}>Request a quote</Link>
            <ul className="quote-contact">
              <li><Icon name="mail" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Icon name="phone" /><a href={phoneHref(site.phone)}>{site.phone}</a></li>
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
