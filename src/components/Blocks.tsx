import Link from "next/link";
import { site } from "@/config/site";
import { STEPS } from "@/content/home";
import type { Service } from "@/content/services";
import { formatDate, type Article } from "@/content/articles";
import Icon from "./Icon";

/** Structured data (schema.org) for search engines. */
export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}

/** Title band at the top of every inner page. */
export function PageHeader({ title, lead, crumbs }: { title: string; lead?: string; crumbs: [string, string][] }) {
  return (
    <section className="page-header">
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            {crumbs.map(([name, href], i) => (
              <li key={href}>{i < crumbs.length - 1 ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function ServiceCards({ items }: { items: Service[] }) {
  return (
    <div className="grid grid-3">
      {items.map((s) => (
        <Link className="card service-card" href={`/services/${s.slug}/`} key={s.slug}>
          <span className="card-icon"><Icon name={s.icon} /></span>
          <h3>{s.title}</h3>
          <p>{s.short}</p>
          <span className="link-arrow">Learn more <Icon name="arrow" /></span>
        </Link>
      ))}
    </div>
  );
}

export function PostList({ posts }: { posts: Article[] }) {
  return (
    <div className="grid grid-3">
      {posts.map((a) => (
        <Link className="card post-card" href={`/articles/${a.slug}/`} key={a.slug}>
          <p className="post-meta"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.read} min read</p>
          <h3>{a.title}</h3>
          <p>{a.excerpt}</p>
          <span className="link-arrow">Read article <Icon name="arrow" /></span>
        </Link>
      ))}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps">
      {STEPS.map(([t, d], i) => (
        <li key={t}>
          <span className="step-num">{i + 1}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <h2>Ready to plan your next trip?</h2>
        <p>Tell us what you have in mind and we&apos;ll send a free, no-obligation quote.</p>
        <div className="cta-actions">
          <Link className="btn btn-primary btn-lg" href="/contact/">Get a free quote</Link>
          <a className="btn btn-light btn-lg" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </section>
  );
}
