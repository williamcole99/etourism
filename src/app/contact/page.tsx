import { site } from "@/config/site";
import { addressLines, breadcrumbSchema, filled, organizationSchema, pageMetadata, phoneHref, waHref } from "@/lib/seo";
import { JsonLd, PageHeader } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${site.brand} to plan your trip. Email ${site.email}, call us, or send an enquiry and we will reply shortly.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema([["Home", "/"], ["Contact", "/contact/"]])]} />
      <PageHeader
        title="Contact us"
        lead="Send us a message and we'll get back to you, usually within one working day."
        crumbs={[["Home", "/"], ["Contact", "/contact/"]]}
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="h3">Contact details</h2>
            <ul className="contact-list">
              <li><Icon name="mail" /><div><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div></li>
              <li><Icon name="phone" /><div><strong>Phone</strong><a href={phoneHref(site.phone)}>{site.phone}</a></div></li>
              {filled(site.whatsapp) && (
                <li><Icon name="whatsapp" /><div><strong>WhatsApp</strong><a href={waHref(site.whatsapp)} target="_blank" rel="noopener">{site.whatsapp}</a></div></li>
              )}
              <li><Icon name="pin" /><div><strong>Address</strong><address>{addressLines().join(", ")}</address></div></li>
              <li><Icon name="clock" /><div><strong>Opening hours</strong><span>{site.hours}</span></div></li>
            </ul>
          </div>
          <div className="form-box">
            <h2 className="h3">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
