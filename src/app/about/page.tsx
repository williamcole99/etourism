import { site } from "@/config/site";
import { ABOUT_PAGE } from "@/content/home";
import { addressLines, breadcrumbSchema, organizationSchema, pageMetadata } from "@/lib/seo";
import { CtaBand, JsonLd, PageHeader, SectionHead } from "@/components/Blocks";
import Icon from "@/components/Icon";

export const metadata = pageMetadata({ title: ABOUT_PAGE.title, description: ABOUT_PAGE.description, path: "/about/" });

export default function AboutPage() {
  // Company details shown in the table — all pulled from src/config/site.ts
  const rows: [string, string][] = [
    ["Trading name", site.brand],
    ...(site.legalName ? [["Registered business name", site.legalName] as [string, string]] : []),
    ...(site.registrationNumber ? [[site.registrationLabel, site.registrationNumber] as [string, string]] : []),
    ...(site.taxNumber ? [[site.taxLabel, site.taxNumber] as [string, string]] : []),
    ["Address", addressLines().join(", ")],
    ["Email", site.email],
    ["Phone", site.phone],
    ["Website", site.url.replace(/^https?:\/\//, "")],
    ["Opening hours", site.hours],
  ];

  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema([["Home", "/"], ["About Us", "/about/"]])]} />
      <PageHeader title="About us" lead={ABOUT_PAGE.description} crumbs={[["Home", "/"], ["About Us", "/about/"]]} />

      <section className="section">
        <div className="container narrow">
          <h2>Our story</h2>
          {ABOUT_PAGE.story.map((p) => <p className="lead" key={p}>{p}</p>)}
          <blockquote className="mission"><span>Our mission</span>{ABOUT_PAGE.mission}</blockquote>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container">
          <SectionHead eyebrow="Our values" title="What we stand for" />
          <div className="grid grid-3">
            {ABOUT_PAGE.values.map(([icon, title, text]) => (
              <div className="card" key={title}>
                <span className="card-icon"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="company-information">
        <div className="container narrow">
          <SectionHead eyebrow="Company information" title="Who you are dealing with" />
          <table className="info-table">
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
