import { BasicPage } from "@/components/BasicPage";
import { siteConfig } from "@/lib/config";
export default function Contact() {
  return (
    <BasicPage
      eyebrow="Come say hello"
      title="Find Nodda Paws in Tilak Nagar."
      intro={siteConfig.address}
      scene="store-front"
    >
      <div className="split">
        <div className="panel">
          <h2>Call the team</h2>
          <p>
            <a href={"tel:+91" + siteConfig.phone}>{siteConfig.phoneDisplay}</a>
            <br />
            <a href={"tel:+91" + siteConfig.secondaryPhone}>{siteConfig.secondaryPhoneDisplay}</a>
          </p>
          <p>Opening hours and holiday exceptions require direct confirmation.</p>
        </div>
        <div className="panel">
          <h2>Map loads on your choice</h2>
          <p>
            To avoid loading third-party tracking automatically, open directions when you are ready.
          </p>
          <a className="button" href={siteConfig.maps} target="_blank" rel="noreferrer">
            Open Google Maps
          </a>
        </div>
      </div>
    </BasicPage>
  );
}
