import Link from "next/link";
export default function Login() {
  return (
    <main id="main" className="section staff-shell">
      <div className="shell" style={{ maxWidth: 560 }}>
        <div className="panel stack">
          <p className="eyebrow">Staff demonstration</p>
          <h1>This is not real security.</h1>
          <p>
            The staff area is intentionally open in demo mode. Production will require authenticated
            roles and server-side authorisation.
          </p>
          <Link className="button dark" href="/staff">
            Enter staff demo
          </Link>
        </div>
      </div>
    </main>
  );
}
