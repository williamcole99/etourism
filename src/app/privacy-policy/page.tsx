import { PRIVACY } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.brand} collects, uses and protects your personal information.`,
  path: "/privacy-policy/",
});

export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy/" sections={PRIVACY} />;
}
