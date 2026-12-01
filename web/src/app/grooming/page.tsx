import { ServicePage } from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/grooming",
  "Grooming in Tilak Nagar",
  "Ask Nodda Paws in Tilak Nagar, West Delhi about dog grooming.",
);

export default function Page() {
  return (
    <ServicePage
      name="Grooming"
      scene="grooming"
      tone={2}
      title="Fresh trim. Full strut."
      intro="Grooming is booked directly with the team. Call or send a message and tell us about your pet."
      askAbout={[
        "What a session includes for your pet",
        "How long to set aside",
        "Coat, skin or temperament notes we should know",
        "Prices and available times",
      ]}
    />
  );
}
