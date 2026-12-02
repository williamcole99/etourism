import { SERVICES } from "@/content/services";
import { breadcrumbSchema, organizationSchema, pageMetadata } from "@/lib/seo";
import { CtaBand, JsonLd, PageHeader, SectionHead, ServiceCards, Steps } from "@/components/Blocks";

export const metadata = pageMetadata({
  title: "Our Services",
  description: "Tailor-made holidays, flight and hotel booking, tours and excursions, honeymoons, group and corporate travel, transfers and travel assistance.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema([["Home", "/"], ["Services", "/services/"]])]} />
      <PageHeader
        title="Our services"
        lead="From a single booking to a fully planned journey. Every service comes with a free, itemised quote."
        crumbs={[["Home", "/"], ["Services", "/services/"]]}
      />
      <section className="section">
        <div className="container"><ServiceCards items={SERVICES} /></div>
      </section>
      <section className="section section-sand">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Four simple steps" />
          <Steps />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
