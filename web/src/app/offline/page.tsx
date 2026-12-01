import { siteConfig, telLink } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/offline", "Offline", "No connection.", false);

export default function Offline() {
  return (
    <main id="main" className="error-page">
      <div>
        <h1>No connection right now.</h1>
        <p>
          Reconnect to keep browsing, or call{" "}
          <a href={telLink(siteConfig.phone)}>{siteConfig.phoneDisplay}</a>.
        </p>
      </div>
    </main>
  );
}
