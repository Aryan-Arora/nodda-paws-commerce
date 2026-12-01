import { BasicPage } from "@/components/BasicPage";
export default function Offers() {
  return (
    <BasicPage
      eyebrow="The noticeboard"
      title="Nothing live—yet."
      intro="There is no verified current offer. This honest state is what visitors see until a dated offer and terms are supplied."
      scene="offer-poster"
    >
      <div className="panel">
        <span className="badge">Ended</span>
        <h2>Past offers stay in the past.</h2>
        <p>
          A previous birthday grooming offer has ended and is not bookable. Live offers will always
          show start date, end date, coverage, terms and how to claim.
        </p>
      </div>
    </BasicPage>
  );
}
