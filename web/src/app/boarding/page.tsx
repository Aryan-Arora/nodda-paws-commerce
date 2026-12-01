import { ServicePage } from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/boarding",
  "Boarding in Tilak Nagar",
  "Ask Nodda Paws in Tilak Nagar, West Delhi about pet boarding.",
);

export default function Page() {
  return (
    <ServicePage
      name="Boarding"
      scene="boarding"
      tone={0}
      title="Somewhere for them to stay."
      intro="Ask us about boarding before you plan around it, and we’ll tell you what is available."
      askAbout={[
        "Whether we can take your pet on your dates",
        "Drop-off and pick-up times",
        "What to bring",
        "Health records and temperament, and prices",
      ]}
    />
  );
}
