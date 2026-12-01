import { demoMode } from "@/lib/config";
import type { Category } from "@/lib/types";

export type Scene =
  | Category
  | "noddy"
  | "shop"
  | "grooming"
  | "boarding"
  | "daycare"
  | "community"
  | "winter"
  | "reel";

type Props = {
  scene: Scene;
  alt: string;
  tone?: number;
  view?: "main" | "detail";
  ratio?: string;
  className?: string;
};

const grounds = ["#dceeff", "#fff0c2", "#ffe1ee", "#eef0e4", "#e9e6f7"];
const fills = ["#5395d0", "#ffc92b", "#ff8dbf", "#2f4858", "#c96f4a"];
const ink = "#0a0f1c";
const paper = "#fffdf7";

function Drawing({ scene, fill }: { scene: Scene; fill: string }) {
  const line = { stroke: ink, strokeWidth: 6, strokeLinejoin: "round" as const };
  switch (scene) {
    case "clothing":
      return (
        <g {...line}>
          <path fill={fill} d="M148 118h104l62 44-30 52-30-16v98H146v-98l-30 16-30-52z" />
          <path fill={paper} d="M162 118c6 34 70 34 76 0z" />
          <path fill="none" d="M146 272h108M146 236h108" strokeDasharray="2 14" />
        </g>
      );
    case "walk":
      return (
        <g {...line} fill="none">
          <path
            stroke={fill}
            strokeWidth="26"
            d="M120 150c0-70 160-70 160 0v70c0 90-160 90-160 0z"
          />
          <path stroke={fill} strokeWidth="26" d="M125 205h150" />
          <circle cx="200" cy="205" r="24" fill={paper} />
          <path d="M200 88V62m-18 0h36" strokeLinecap="round" />
        </g>
      );
    case "sleep":
      return (
        <g {...line}>
          <ellipse cx="200" cy="230" rx="140" ry="76" fill={fill} />
          <ellipse cx="200" cy="220" rx="96" ry="44" fill={paper} />
          <path fill="none" d="M246 106h40l-40 42h40" />
        </g>
      );
    case "play":
      return (
        <g {...line}>
          <circle cx="200" cy="200" r="104" fill={fill} />
          <path fill="none" stroke={paper} strokeWidth="14" d="M112 150c60 20 66 90 28 132" />
          <path fill="none" stroke={paper} strokeWidth="14" d="M290 140c-62 14-72 88-34 134" />
        </g>
      );
    case "care":
    case "grooming":
      return (
        <g {...line}>
          <rect x="96" y="150" width="150" height="56" rx="28" fill={fill} />
          <path fill="none" d="M120 206v52m26-52v52m26-52v52m26-52v52m26-52v52" />
          <path fill="none" d="m258 108 52 118m-4-118-52 118" />
          <circle cx="248" cy="252" r="24" fill={paper} />
          <circle cx="316" cy="252" r="24" fill={paper} />
          <circle cx="106" cy="102" r="20" fill={paper} />
          <circle cx="150" cy="82" r="11" fill={paper} />
        </g>
      );
    case "treats":
      return (
        <g {...line}>
          <rect x="132" y="132" width="136" height="166" rx="20" fill={paper} />
          <rect x="146" y="100" width="108" height="32" rx="8" fill={fill} />
          <path
            fill={fill}
            d="M168 200a14 14 0 0 1 14 20h36a14 14 0 1 1 18 18 14 14 0 1 1-18 18h-36a14 14 0 1 1-18-18 14 14 0 0 1 4-38z"
          />
        </g>
      );
    case "home":
      return (
        <g {...line}>
          <path fill={fill} d="M92 190h216l-30 96H122z" />
          <ellipse cx="200" cy="190" rx="108" ry="26" fill={paper} />
          <circle cx="170" cy="188" r="10" fill={fill} />
          <circle cx="204" cy="194" r="10" fill={fill} />
          <circle cx="232" cy="184" r="10" fill={fill} />
        </g>
      );
    case "shop":
      return (
        <g {...line}>
          <rect x="76" y="150" width="248" height="164" fill={paper} />
          <path
            fill={fill}
            d="M60 150 90 92h220l30 58c-12 30-44 30-56 0-12 30-44 30-56 0-12 30-44 30-56 0-12 30-44 30-56 0-12 30-44 30-56 0z"
          />
          <rect x="106" y="206" width="76" height="62" fill="#dceeff" />
          <rect x="222" y="206" width="64" height="108" fill={fill} />
        </g>
      );
    case "boarding":
      return (
        <g {...line}>
          <path fill={paper} d="M96 188 200 100l104 88v122H96z" />
          <path fill="none" strokeWidth="16" stroke={fill} d="M74 200 200 94l126 106" />
          <path fill={ink} d="M166 310v-48a34 34 0 0 1 68 0v48z" />
          <path fill={fill} d="M300 84a30 30 0 1 0 28 42 38 38 0 0 1-28-42z" />
        </g>
      );
    case "daycare":
      return (
        <g {...line}>
          <circle cx="292" cy="110" r="40" fill={fill} />
          <path fill={paper} d="M60 300c40-80 130-80 170 0z" />
          <circle cx="170" cy="214" r="34" fill={fill} />
          <path fill="none" d="M92 150c24-30 52-30 76 0" strokeDasharray="4 16" />
        </g>
      );
    case "community":
      return (
        <g {...line}>
          <rect x="104" y="176" width="192" height="130" rx="10" fill={fill} />
          <rect x="92" y="150" width="216" height="36" rx="8" fill={paper} />
          <path
            fill={paper}
            d="M200 262c-60-34-40-74-16-66 9 3 16 14 16 14s7-11 16-14c24-8 44 32-16 66z"
          />
          <path fill="none" d="M170 112l14 20m46-20-14 20m-16-32v28" />
        </g>
      );
    case "winter":
      return (
        <g {...line} fill="none">
          <path d="M200 88v224M103 144l194 112M103 256l194-112" strokeLinecap="round" />
          <path d="m172 104 28 26 28-26m-56 192 28-26 28 26" />
          <circle cx="200" cy="200" r="38" fill={fill} />
        </g>
      );
    case "reel":
      return (
        <g {...line}>
          <circle cx="200" cy="200" r="76" fill={paper} />
          <path fill={fill} d="m180 162 62 38-62 38z" />
        </g>
      );
    case "noddy":
      // A neutral photo frame. The mascot is never drawn or imitated (DESIGN.md section 6).
      return (
        <g {...line}>
          <rect x="86" y="116" width="228" height="176" rx="14" fill={paper} />
          <path fill={fill} d="m104 272 62-76 42 48 30-30 58 58z" />
          <circle cx="258" cy="164" r="20" fill={fill} />
        </g>
      );
  }
}

/**
 * Local stand-in art, replaced slot by slot (see ASSETS.md). With demo mode off nothing is
 * rendered, because placeholders never ship to production.
 */
export function PlaceholderArt({
  scene,
  alt,
  tone = 0,
  view = "main",
  ratio = "4 / 5",
  className = "",
}: Props) {
  if (!demoMode) return null;
  return (
    <div className={`art ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={alt}>
      <svg
        viewBox={view === "detail" ? "90 90 220 220" : "40 40 320 320"}
        preserveAspectRatio="xMidYMid meet"
        style={{ background: grounds[tone % grounds.length] }}
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="200" cy="318" rx="130" ry="12" fill={ink} opacity="0.1" />
        <Drawing scene={scene} fill={fills[tone % fills.length]} />
      </svg>
      <span className="art-marker" aria-hidden="true">
        placeholder
      </span>
    </div>
  );
}
