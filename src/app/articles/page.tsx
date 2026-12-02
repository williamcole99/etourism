import { ARTICLES } from "@/content/articles";
import { breadcrumbSchema, organizationSchema, pageMetadata } from "@/lib/seo";
import { CtaBand, JsonLd, PageHeader, PostList } from "@/components/Blocks";

export const metadata = pageMetadata({
  title: "Articles: Travel Tips & Inspiration",
  description: "Travel tips, planning guides and inspiration from the eTourism team.",
  path: "/articles/",
});

export default function ArticlesPage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema([["Home", "/"], ["Articles", "/articles/"]])]} />
      <PageHeader
        title="Travel tips & inspiration"
        lead="Practical advice from our travel planners to help you plan better trips."
        crumbs={[["Home", "/"], ["Articles", "/articles/"]]}
      />
      <section className="section">
        <div className="container"><PostList posts={ARTICLES} /></div>
      </section>
      <CtaBand />
    </>
  );
}
