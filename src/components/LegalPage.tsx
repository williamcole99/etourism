import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd, PageHeader } from "./Blocks";

export type LegalSection = { heading: string; body: React.ReactNode };

/** Change this date whenever you edit a policy. */
export const LEGAL_UPDATED = "2 December 2026";

export default function LegalPage({ title, path, sections }: { title: string; path: string; sections: LegalSection[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Home", "/"], [title, path]])} />
      <PageHeader title={title} lead={`Last updated: ${LEGAL_UPDATED}`} crumbs={[["Home", "/"], [title, path]]} />
      <section className="section">
        <div className="container narrow prose">
          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2>{i + 1}. {s.heading}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
