import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/lib/content";
export default function Page() {
  return <PolicyPage {...policies.shipping} />;
}
