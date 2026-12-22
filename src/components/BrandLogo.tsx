import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showTagline = true,
  className = "",
}: BrandLogoProps) {
  const titleColor = variant === "dark" ? "#FFFFFF" : "#0E4B9E";
  const taglineColor = variant === "dark" ? "#4ADE80" : "#009639";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom SVG Mark faithful to Hyganics Agrotech Pvt Ltd logo */}
      <svg
        viewBox="0 0 120 100"
        className="h-11 w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Hyganics Agrotech Logo Mark"
      >
        {/* Royal Blue 'H' Letterform */}
        <path
          d="M26 16H42V44H62V16H78V80H62V56H42V80H26V16Z"
          fill={variant === "dark" ? "#3B82F6" : "#0E4B9E"}
        />

        {/* Vibrant Green Leaf on Left Stem of H */}
        <path
          d="M36 30C22 36 16 52 24 64C32 62 42 52 40 35C39.5 32.5 38 30.8 36 30Z"
          fill="#009639"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path
          d="M34 36C31 44 28 52 25 60"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Golden Wheat Stalk on Right Side */}
        <g>
          <path
            d="M78 14C78 14 78 60 78 72"
            stroke="#F6A800"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Wheat grains left & right */}
          <path d="M77 20C71 23 68 30 74 34C76 30 77 25 77 20Z" fill="#F6A800" />
          <path d="M79 20C85 23 88 30 82 34C80 30 79 25 79 20Z" fill="#F6A800" />
          <path d="M77 32C70 35 67 43 74 47C76 43 77 37 77 32Z" fill="#F6A800" />
          <path d="M79 32C86 35 89 43 82 47C80 43 79 37 79 32Z" fill="#F6A800" />
          <path d="M77 45C70 48 67 56 74 60C76 56 77 50 77 45Z" fill="#F6A800" />
          <path d="M79 45C86 48 89 56 82 60C80 56 79 50 79 45Z" fill="#F6A800" />
          {/* Top tip */}
          <path d="M78 8C75 13 75 18 78 21C81 18 81 13 78 8Z" fill="#F6A800" />
        </g>

        {/* Green Orbital Swoosh */}
        <path
          d="M14 54C8 72 34 86 72 80C98 76 112 60 100 48C94 42 86 41 84 41C94 45 100 54 92 63C80 75 44 79 24 68C16 63 14 57 14 54Z"
          fill="#009639"
        />
      </svg>

      <div className="flex flex-col leading-tight">
        <span
          className="font-display text-base sm:text-lg font-extrabold tracking-tight"
          style={{ color: titleColor }}
        >
          Hyganics Agrotech{" "}
          <span className="font-bold opacity-90">Pvt Ltd</span>
        </span>
        {showTagline && (
          <span
            className="text-[11px] sm:text-xs font-semibold tracking-wide"
            style={{ color: taglineColor }}
          >
            Prosperous Agriculture and Farmers
          </span>
        )}
      </div>
    </div>
  );
}
