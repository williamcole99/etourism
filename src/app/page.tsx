import Link from "next/link";
import { ABOUT_INTRO, HOME, WHY } from "@/content/home";
import { SERVICES } from "@/content/services";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { CtaBand, JsonLd, SectionHead, ServiceCards } from "@/components/Blocks";
import Icon from "@/components/Icon";
import ImageSlot from "@/components/ImageSlot";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Travel agency</p>
            <h1>{HOME.heroTitle}</h1>
            <p className="lead">{HOME.heroText}</p>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/contact/">Get a free quote</Link>
              <Link className="btn btn-outline btn-lg" href="/services/">Our services</Link>
            </div>
          </div>
          <ImageSlot image="hero" className="hero-img" priority />
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our services" title="Everything you need for a well-planned trip" />
          <ServiceCards items={SERVICES} />
        </div>
      </section>

      {/* About */}
      <section className="section section-sand">
        <div className="container split">
          <ImageSlot image="about" className="about-img" />
          <div>
            <p className="eyebrow">About us</p>
            <h2>{ABOUT_INTRO.title}</h2>
            <p className="lead">{ABOUT_INTRO.text}</p>
            <ul className="checklist">
              {ABOUT_INTRO.points.map((p) => (
                <li key={p}><Icon name="check" />{p}</li>
              ))}
            </ul>
            <Link className="btn btn-outline" href="/about/">More about us</Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why choose us" title="Expert planning, without the stress" />
          <div className="grid grid-4">
            {WHY.map(([icon, title, text]) => (
              <div className="feature" key={title}>
                <span className="card-icon"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
