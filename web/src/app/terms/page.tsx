import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/terms", "Terms", "Nodda Paws terms information.", false);

export default function Page() {
  return <PolicyPage {...policies.terms} />;
}
