import { cn } from "@/lib/utils";

interface CornerFloralProps {
  className?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

const positionTransforms: Record<NonNullable<CornerFloralProps["position"]>, string> = {
  "top-left": "",
  "top-right": "scale-x-[-1]",
  "bottom-left": "scale-y-[-1]",
  "bottom-right": "scale-x-[-1] scale-y-[-1]",
};

/**
 * Fine-line botanical rose & olive sprig ornament for stationery corners.
 */
export function CornerFloral({
  className,
  position = "top-left",
}: CornerFloralProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={cn(
        "pointer-events-none select-none",
        positionTransforms[position],
        className
      )}
    >
      {/* Delicate gold stems */}
      <path
        d="M16 142C22 98 46 58 92 32C112 21 134 16 156 16"
        stroke="#C49A55"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M18 112C34 86 58 64 90 50"
        stroke="#7B8067"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M44 40C58 26 82 20 112 22"
        stroke="#7B8067"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />

      {/* Sage leaves */}
      <path
        d="M36 96C26 86 24 72 34 62C42 72 44 86 36 96Z"
        fill="#7B8067"
        fillOpacity="0.16"
        stroke="#7B8067"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M58 72C52 60 56 46 68 42C72 54 68 66 58 72Z"
        fill="#7B8067"
        fillOpacity="0.14"
        stroke="#7B8067"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M94 40C102 28 116 24 128 30C120 40 106 44 94 40Z"
        fill="#7B8067"
        fillOpacity="0.14"
        stroke="#7B8067"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M28 124C16 120 12 108 18 98C28 104 32 114 28 124Z"
        fill="#7B8067"
        fillOpacity="0.15"
        stroke="#7B8067"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />

      {/* Champagne rose blossom */}
      <g transform="translate(46 46)">
        <circle
          cx="0"
          cy="0"
          r="15"
          fill="#FAF5EC"
          stroke="#C49A55"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <path
          d="M-8 -4C-4 -10 6 -10 10 -3C12 4 6 10 -1 10C-8 10 -12 3 -8 -4Z"
          fill="#E9DDCB"
          fillOpacity="0.55"
          stroke="#C49A55"
          strokeWidth="0.85"
        />
        <path
          d="M-4 -2C-1 -6 5 -5 6 0C6 4 1 6 -3 4C-5 3 -6 0 -4 -2Z"
          stroke="#C49A55"
          strokeWidth="0.8"
        />
        <circle cx="0" cy="0" r="1.8" fill="#C49A55" fillOpacity="0.8" />
      </g>

      {/* Secondary blossom bud */}
      <g transform="translate(88 26)">
        <circle
          cx="0"
          cy="0"
          r="8"
          fill="#FAF5EC"
          stroke="#C49A55"
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
        <circle cx="0" cy="0" r="3" fill="#C49A55" fillOpacity="0.35" />
      </g>
      <g transform="translate(24 84)">
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="#FAF5EC"
          stroke="#C49A55"
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
        <circle cx="0" cy="0" r="2.5" fill="#C49A55" fillOpacity="0.35" />
      </g>
    </svg>
  );
}

/**
 * Minimal horizontal champagne-gold divider with central diamond-botanical motif.
 */
export function OrnamentalDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-4", className)}
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-champagne/60 sm:w-24" />
      <svg
        viewBox="0 0 32 16"
        fill="none"
        className="h-3.5 w-7 shrink-0 text-champagne"
      >
        <path
          d="M16 2L20 8L16 14L12 8L16 2Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#C49A55"
          fillOpacity="0.18"
        />
        <path
          d="M2 8H10M22 8H30"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />
        <circle cx="16" cy="8" r="1.3" fill="currentColor" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-champagne/60 sm:w-24" />
    </div>
  );
}

/**
 * Embossed metallic champagne-gold wax seal with couple initials.
 */
export function WaxSeal({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-16 w-16 items-center justify-center rounded-full shadow-[0_8px_20px_rgba(59,42,32,0.28),inset_0_2px_4px_rgba(255,255,255,0.45)] sm:h-20 sm:w-20",
        className
      )}
      style={{
        background:
          "radial-gradient(circle at 32% 28%, #E7CE9B 0%, #C49A55 45%, #9B7434 88%, #7E5B24 100%)",
      }}
    >
      {/* Organic wax rim */}
      <span
        aria-hidden="true"
        className="absolute inset-1 rounded-full border border-white/35"
      />
      <span
        aria-hidden="true"
        className="absolute inset-2.5 rounded-full border border-espresso/20 shadow-[inset_0_1px_3px_rgba(59,42,32,0.3)]"
      />
      <span className="relative font-serif text-sm tracking-[0.18em] text-ivory drop-shadow-[0_1px_1px_rgba(59,42,32,0.45)] sm:text-base">
        {initials}
      </span>
    </div>
  );
}
