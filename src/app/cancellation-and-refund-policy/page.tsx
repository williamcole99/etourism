import { REFUNDS } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Cancellation & Refund Policy",
  description: `How cancellations, changes and refunds work for travel booked with ${site.brand}.`,
  path: "/cancellation-and-refund-policy/",
});

export default function Page() {
  return <LegalPage title="Cancellation & Refund Policy" path="/cancellation-and-refund-policy/" sections={REFUNDS} />;
}
