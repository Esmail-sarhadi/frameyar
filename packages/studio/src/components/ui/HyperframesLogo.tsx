import { useId } from "react";

// Frameyar's mark: an open frame with a four-point spark on its open corner and a
// play triangle inside. Same geometry as brand/logo-options.html, option 1, rescaled
// from a 64 viewBox to 100.
const GRADIENT = { x1: 12, y1: 9, x2: 90, y2: 93 } as const;

export function HyperframesLogo({ showWord = true }: { showWord?: boolean } = {}) {
  const uid = useId().replace(/:/g, "");
  const gradientId = `fy-frame-${uid}`;
  return (
    <span className="inline-flex shrink-0 items-center gap-2 select-none" aria-label="Frameyar">
      <svg
        width={22}
        height={22}
        viewBox="0 0 100 100"
        fill="none"
        className="shrink-0"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} {...GRADIENT} gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--color-brand-gradient-from)" />
            <stop offset="0.55" stopColor="#b06ce0" />
            <stop offset="1" stopColor="var(--color-brand-gradient-to)" />
          </linearGradient>
        </defs>
        <path
          d="M56.2 14.1H34.4A20.3 20.3 0 0 0 14.1 34.4v31.2a20.3 20.3 0 0 0 20.3 20.3h31.2a20.3 20.3 0 0 0 20.3-20.3V43.8"
          stroke={`url(#${gradientId})`}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M69.5 10.2c1.6-4.1 7.2-4.1 8.8 0l2.3 6.1a4.7 4.7 0 0 0 2.8 2.8l6.1 2.3c4.1 1.6 4.1 7.2 0 8.8l-6.1 2.3a4.7 4.7 0 0 0-2.8 2.8l-2.3 6.1c-1.6 4.1-7.2 4.1-8.8 0l-2.3-6.1a4.7 4.7 0 0 0-2.8-2.8l-6.1-2.3c-4.1-1.6-4.1-7.2 0-8.8l6.1-2.3a4.7 4.7 0 0 0 2.8-2.8z"
          fill="var(--color-spark)"
        />
        <path
          d="M41.4 37.8c0-2.6 2.8-4.3 5.1-2.9l19.3 12.2a3.4 3.4 0 0 1 0 5.8L46.5 65.1c-2.3 1.4-5.1-.3-5.1-2.9z"
          fill={`url(#${gradientId})`}
        />
      </svg>
      {showWord && (
        <span className="hf-logo-word text-[15px] leading-none font-semibold tracking-[-0.02em] text-text-0">
          Frameyar
        </span>
      )}
    </span>
  );
}
