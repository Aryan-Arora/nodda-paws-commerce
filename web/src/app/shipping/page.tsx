import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/shipping",
  "Shipping",
  "Nodda Paws shipping information.",
  false,
);

export default function Page() {
  return <PolicyPage {...policies.shipping} />;
}
