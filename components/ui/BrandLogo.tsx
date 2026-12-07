import { useId } from "react";

type BrandLogoProps = {
  size?: number;
  className?: string;
  label?: string;
};

/**
 * Geometric technological "M" isotype for "Esto es fútbol".
 * Replace the `<path>` geometry inside `<svg>` to swap in a custom mark.
 */
export default function BrandLogo({
  size = 32,
  className,
  label,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `brand-m-grad-${uid}`;
  const glowId = `brand-m-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="8"
          y1="54"
          x2="56"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0047FF" />
          <stop offset="52%" stopColor="#0095FF" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
        <linearGradient
          id={glowId}
          x1="12"
          y1="12"
          x2="52"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0047FF" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Outer chamfered tech frame */}
      <path
        d="M14 4H50L60 14V50L50 60H14L4 50V14L14 4Z"
        fill="#050811"
        fillOpacity="0.88"
        stroke={`url(#${glowId})`}
        strokeWidth="1.5"
      />

      {/* Sharp geometric "M" monogram */}
      <path
        d="M14 49V17L21.5 15L32 30.5L42.5 15L50 17V49H42.5V29.5L32 44.5L21.5 29.5V49H14Z"
        fill={`url(#${gradId})`}
      />

      {/* Razor-sharp cyan apex highlight */}
      <path
        d="M21.5 15L32 30.5L42.5 15L39.2 21.8L32 32.5L24.8 21.8L21.5 15Z"
        fill="#FFFFFF"
        fillOpacity="0.48"
      />
    </svg>
  );
}
