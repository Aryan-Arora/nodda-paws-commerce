"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="error-page">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1>The page didn’t load this time.</h1>
        <p>Please try again or call the store.</p>
        <button className="button" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
