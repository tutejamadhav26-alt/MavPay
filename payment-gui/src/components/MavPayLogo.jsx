import React, { useId } from 'react';

/**
 * Animated vector emblem matching the official MavPay stamp logo:
 * Cobalt blue badge, double concentric rings, "SINCE 2026" / "A PAYMENT APP"
 * arc text, and bold "Mavpay" wordmark with continuous shimmer & orbital motion.
 */
export default function MavPayLogo({ size = 58, interactive = true, spinning = false }) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `mavpay-top-arc-${uid}`;
  const bottomArcId = `mavpay-bottom-arc-${uid}`;
  const clipId = `mavpay-circle-clip-${uid}`;
  const shimmerId = `mavpay-shimmer-${uid}`;

  return (
    <div
      className={`mavpay-logo-wrap ${interactive ? 'is-interactive' : ''} ${spinning ? 'is-loading' : ''}`}
      style={{ width: size, height: size }}
      aria-label="MavPay Logo"
    >
      <div className="mavpay-logo-glow" />
      <svg
        viewBox="0 0 240 220"
        width={size}
        height={size}
        className="mavpay-logo-svg"
        role="img"
        aria-label="MavPay — Since 2026 — A Payment App"
      >
        <defs>
          <path id={topArcId} d="M 62,108 A 58,58 0 0,1 178,108" />
          <path id={bottomArcId} d="M 55,118 A 65,65 0 0,0 185,118" />
          <clipPath id={clipId}>
            <circle cx="120" cy="110" r="88" />
          </clipPath>
          <linearGradient id={shimmerId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.42)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Subtle outer orbital dash ring */}
        <circle
          cx="120"
          cy="110"
          r="98"
          fill="none"
          stroke="rgba(70, 115, 242, 0.28)"
          strokeWidth="2"
          strokeDasharray="10 14"
          className="mavpay-orbit-ring"
        />

        {/* Main cobalt badge circle */}
        <circle cx="120" cy="110" r="88" fill="#4673f2" className="mavpay-base-circle" />

        {/* Double concentric inner white rings */}
        <g className="mavpay-inner-rings">
          <circle cx="120" cy="110" r="80" fill="none" stroke="#fbfaf7" strokeWidth="3.2" />
          <circle cx="120" cy="110" r="72" fill="none" stroke="#fbfaf7" strokeWidth="3.2" />
        </g>

        {/* Curved stamp typography */}
        <text
          fill="#fbfaf7"
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="2.4"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            SINCE 2026
          </textPath>
        </text>

        <text
          fill="#fbfaf7"
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontSize="12"
          fontWeight="600"
          letterSpacing="2.2"
        >
          <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
            A PAYMENT APP
          </textPath>
        </text>

        {/* Diagonal shimmer sweep clipped inside the circle */}
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="-120"
            y="0"
            width="240"
            height="220"
            fill={`url(#${shimmerId})`}
            className="mavpay-shimmer-rect"
          />
        </g>

        {/* Bold extending "Mavpay" wordmark with cobalt outline */}
        <text
          x="120"
          y="124"
          textAnchor="middle"
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontSize="52"
          fontWeight="800"
          letterSpacing="-1.5"
          fill="#fbfaf7"
          stroke="#4673f2"
          strokeWidth="13"
          strokeLinejoin="round"
          paintOrder="stroke fill"
          className="mavpay-wordmark"
        >
          Mavpay
        </text>
      </svg>
    </div>
  );
}
