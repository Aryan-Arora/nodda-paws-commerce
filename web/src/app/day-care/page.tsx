import { ServicePage } from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/day-care",
  "Day care in Tilak Nagar",
  "Ask Nodda Paws in Tilak Nagar, West Delhi about pet day care.",
);

export default function Page() {
  return (
    <ServicePage
      name="Day care"
      scene="daycare"
      tone={1}
      title="Ask about the daytime."
      intro="Check with us whether day care suits your pet and which days are available."
      askAbout={[
        "Whether your pet is a good fit",
        "Hours and available days",
        "What to bring",
        "Prices",
      ]}
    />
  );
}
