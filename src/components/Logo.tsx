import Link from "next/link";
import { site } from "@/config/site";

/** The eTourism mark: a lowercase "e" drawn as a journey loop, with a coral sun. */
export function LogoMark({ id = "lm" }: { id?: string }) {
  return (
    <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16A6A3" />
          <stop offset="1" stopColor="#0A2E36" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#${id})`} />
      <path d="M13.5 25h21A10.5 10.5 0 1 0 31.4 32.4" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="12.5" r="3.6" fill="#FF7A59" />
    </svg>
  );
}

export default function Logo({ id }: { id: string }) {
  return (
    <Link className="brand" href="/" aria-label={`${site.brand} home`}>
      <LogoMark id={id} />
      <span className="brand-name">
        <span className="brand-e">e</span>Tourism
      </span>
    </Link>
  );
}
