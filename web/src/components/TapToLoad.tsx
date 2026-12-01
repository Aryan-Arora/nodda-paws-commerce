"use client";
import { useState } from "react";

/** Nothing is requested from the other site until the visitor asks for it (DESIGN.md section 9). */
export function TapToLoad({
  src,
  title,
  button,
  fallbackHref,
  fallbackText,
  ratio = "16 / 9",
}: {
  src: string;
  title: string;
  button: string;
  fallbackHref: string;
  fallbackText: string;
  ratio?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="stack tight">
      <div className="embed" style={{ aspectRatio: ratio }}>
        {loaded ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button className="button secondary" type="button" onClick={() => setLoaded(true)}>
            {button}
          </button>
        )}
      </div>
      <a className="text-link" href={fallbackHref} target="_blank" rel="noreferrer">
        {fallbackText}
      </a>
    </div>
  );
}
