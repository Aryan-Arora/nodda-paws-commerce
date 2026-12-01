import { demoMode } from "@/lib/config";
type Props = { scene: string; alt: string; className?: string; ratio?: string };
const palette = ["#5395D0", "#FFC92B", "#FF8DBF", "#FFF6DC", "#0A0F1C"];
function hash(value: string) {
  return [...value].reduce((n, c) => n + c.charCodeAt(0), 0);
}
export function PlaceholderArt({ scene, alt, className = "", ratio = "4 / 5" }: Props) {
  const n = hash(scene),
    a = palette[n % 4],
    b = palette[(n + 2) % 4],
    dark = palette[4];
  return (
    <figure
      className={`art ${className}`}
      style={{ aspectRatio: ratio }}
      aria-label={alt}
      role="img"
    >
      <svg viewBox="0 0 600 750" aria-hidden="true" focusable="false">
        <rect width="600" height="750" fill={a} />
        <circle cx="500" cy="110" r="125" fill={b} stroke={dark} strokeWidth="10" />
        <path
          d="M-40 620 Q160 430 330 590 T680 520 V800 H-40Z"
          fill="#FFFDF7"
          stroke={dark}
          strokeWidth="10"
        />
        {scene.includes("noddy") ? (
          <>
            <path
              d="M170 390 Q135 185 255 175 Q300 110 345 175 Q465 185 430 390 Q410 540 300 545 Q190 540 170 390Z"
              fill="#fff"
              stroke={dark}
              strokeWidth="12"
            />
            <path
              d="M190 260 Q115 205 145 135 Q235 145 255 225M410 260 Q485 205 455 135 Q365 145 345 225"
              fill={dark}
              stroke={dark}
              strokeWidth="12"
            />
            <circle cx="255" cy="330" r="14" fill={dark} />
            <circle cx="350" cy="330" r="14" fill={dark} />
            <path
              d="M270 385 Q300 410 330 385"
              fill="none"
              stroke={dark}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path d="M285 405 Q300 458 320 405" fill="#FF8DBF" stroke={dark} strokeWidth="7" />
          </>
        ) : scene.includes("groom") ? (
          <>
            <rect
              x="150"
              y="310"
              width="300"
              height="250"
              rx="80"
              fill="#fff"
              stroke={dark}
              strokeWidth="12"
            />
            <circle cx="240" cy="375" r="18" fill={dark} />
            <circle cx="360" cy="375" r="18" fill={dark} />
            <path
              d="M240 455 Q300 500 360 455"
              fill="none"
              stroke={dark}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M105 250 l95 -70 30 45 -95 70M495 250 l-95 -70 -30 45 95 70"
              fill="#FF8DBF"
              stroke={dark}
              strokeWidth="10"
            />
          </>
        ) : (
          <>
            <rect
              x="135"
              y="250"
              width="330"
              height="310"
              rx="55"
              fill="#fff"
              stroke={dark}
              strokeWidth="12"
            />
            <path
              d="M180 340 H420 M180 420 H420"
              stroke={dark}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="225" cy="510" r="38" fill={b} stroke={dark} strokeWidth="10" />
            <circle cx="375" cy="510" r="38" fill={a} stroke={dark} strokeWidth="10" />
          </>
        )}
        <text
          x="35"
          y="710"
          fontFamily="Arial,sans-serif"
          fontSize="27"
          fontWeight="700"
          fill={dark}
        >
          {scene.replaceAll("-", " ").toUpperCase()}
        </text>
      </svg>
      {demoMode ? <span className="art-marker">placeholder</span> : null}
    </figure>
  );
}
