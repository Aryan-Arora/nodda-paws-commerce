import { CartContents } from "@/components/CartContents";
export default function Cart() {
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="eyebrow">Your bag</p>
        <h1>Ready when you are.</h1>
        <CartContents />
      </div>
    </main>
  );
}
