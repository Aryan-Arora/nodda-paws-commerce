import Link from "next/link";

export default function Login() {
  return (
    <div className="panel stack narrow">
      <p className="eyebrow">Staff demonstration</p>
      <h1>This is not real security.</h1>
      <p>
        The staff area is open in the demo and saves changes in this browser only. The live store
        will require signed-in staff with roles.
      </p>
      <Link className="button dark" href="/staff">
        Enter staff demo
      </Link>
    </div>
  );
}
