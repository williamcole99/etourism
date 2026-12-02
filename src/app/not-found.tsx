import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container narrow center">
        <p className="eyebrow">Error 404</p>
        <h1>This page has wandered off the map</h1>
        <p className="lead">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="hero-actions center">
          <Link className="btn btn-primary" href="/">Back to home</Link>
          <Link className="btn btn-outline" href="/contact/">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
