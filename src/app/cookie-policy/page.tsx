import { COOKIES } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: `How ${site.brand} uses cookies and similar technologies on this website.`,
  path: "/cookie-policy/",
});

export default function Page() {
  return <LegalPage title="Cookie Policy" path="/cookie-policy/" sections={COOKIES} />;
}
