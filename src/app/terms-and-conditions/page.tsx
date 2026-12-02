import { TERMS } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.brand} website and booking travel services.`,
  path: "/terms-and-conditions/",
});

export default function Page() {
  return <LegalPage title="Terms & Conditions" path="/terms-and-conditions/" sections={TERMS} />;
}
