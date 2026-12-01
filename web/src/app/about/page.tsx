import { BasicPage } from "@/components/BasicPage";
export default function About() {
  return (
    <BasicPage
      eyebrow="Our story"
      title="A neighbourhood place, hosted by Noddy."
      intro="Nodda Paws brings its shop, care services and community moments together from Tilak Nagar."
      scene="noddy-story"
    >
      <div className="split">
        <div>
          <h2>Warm in character. Clear in practice.</h2>
          <p>
            The brand is playful in headlines and honest in every practical detail. Real team and
            shop stories will replace this demo once approved.
          </p>
        </div>
        <div className="panel">
          <h3>Past community moment</h3>
          <p>
            The dated Birthday Donation Drive with Seva Sarathi ran from 17–27 October. The year and
            approved media remain to be confirmed before publishing.
          </p>
        </div>
      </div>
    </BasicPage>
  );
}
