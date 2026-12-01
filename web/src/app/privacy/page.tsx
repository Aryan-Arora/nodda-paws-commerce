import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/privacy", "Privacy", "Nodda Paws privacy information.", false);

export default function Page() {
  return <PolicyPage {...policies.privacy} />;
}
