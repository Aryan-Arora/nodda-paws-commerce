import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/returns", "Returns", "Nodda Paws returns information.", false);

export default function Page() {
  return <PolicyPage {...policies.returns} />;
}
