export function PolicyPage({
  title,
  intro,
  points,
}: {
  title: string;
  intro: string;
  points: readonly string[];
}) {
  return (
    <main id="main" className="section">
      <article className="shell" style={{ maxWidth: 820 }}>
        <p className="eyebrow">Draft · not a live policy</p>
        <h1>{title}</h1>
        <p className="lede">{intro}</p>
        <p className="notice">
          This route is intentionally marked as a draft. It cannot be used as customer terms until
          the business and legal details are approved.
        </p>
        {points.map((point, index) => (
          <section key={point}>
            <h2>
              {index + 1}. {point}
            </h2>
            <p>
              [OPEN] Confirm the operational rule, responsible party, timing, exclusions and
              customer contact process.
            </p>
          </section>
        ))}
      </article>
    </main>
  );
}
