import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "md",
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 42 : 34;
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
      ? "text-2xl sm:text-3xl"
      : "text-xl sm:text-2xl";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8 21L24 29L40 21V34.5C40 35.6 39.4 36.6 38.4 37.1L25.4 43.6C24.5 44 23.5 44 22.6 43.6L9.6 37.1C8.6 36.6 8 35.6 8 34.5V21Z"
          className="fill-[#131A22] stroke-[#0F172A] dark:stroke-[#F1F5F9]"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M24 29V43.8" stroke="#263241" strokeWidth="1.8" />
        <path
          d="M8 21L3.5 16L19.5 11.5L24 20.5L8 21Z"
          className="fill-[#1C2633] stroke-[#0F172A] dark:stroke-[#F1F5F9]"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M40 21L44.5 16L28.5 11.5L24 20.5L40 21Z"
          className="fill-[#1C2633] stroke-[#0F172A] dark:stroke-[#F1F5F9]"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M8 21L24 13L40 21L24 29L8 21Z" fill="#0B0F14" />
        <circle cx="24" cy="14.5" r="8.5" fill="#F59E0B" fillOpacity="0.22" />
        <circle cx="24" cy="14.5" r="6" fill="#F59E0B" />
        <circle cx="22.2" cy="12.7" r="2" fill="#FEF3C7" />
        <path
          d="M13 10V7.5H15.5"
          stroke="#14B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 10V7.5H32.5"
          stroke="#14B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 19V21.5H15.5"
          stroke="#14B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 19V21.5H32.5"
          stroke="#14B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
          <span className="text-ink">Tote</span>
          <span className="text-[#F59E0B]">Lens</span>
        </span>
      )}
    </span>
  );
}
