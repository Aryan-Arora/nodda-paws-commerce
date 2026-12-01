import Link from "next/link";

export default function Staff() {
  return (
    <>
      <h1>Overview</h1>
      <div className="service-grid">
        {[
          ["Products", "/staff/products", "Create, edit and publish products and variants."],
          ["Inventory", "/staff/inventory", "Record stock movements and review the history."],
          ["Orders", "/staff/orders", "Pack, track, deliver, cancel and record refunds."],
        ].map(([name, href, text]) => (
          <article className="panel stack" key={href}>
            <h2>{name}</h2>
            <p>{text}</p>
            <Link className="button" href={href}>
              Open {name.toLowerCase()}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
