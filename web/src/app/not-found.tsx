import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="error-page">
      <div>
        <p className="eyebrow">404</p>
        <h1>This trail ends here.</h1>
        <p>Try the shop or head back home.</p>
        <div className="cluster">
          <Link className="button" href="/shop">
            Browse shop
          </Link>
          <Link className="button secondary" href="/">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
