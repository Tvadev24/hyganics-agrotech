import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  className = "",
}: BrandLogoProps) {
  if (variant === "dark") {
    return (
      <div
        className={`inline-flex items-center justify-center bg-white rounded-2xl px-4 py-2 shadow-sm select-none ${className}`}
      >
        <div className="relative h-16 w-48 overflow-hidden flex items-center justify-center">
          <img
            src="/images/logo.png"
            alt="Hyganics Agrotech Pvt Ltd"
            className="w-full h-full object-contain scale-[1.85] mix-blend-multiply"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none overflow-hidden h-20 sm:h-[88px] w-44 sm:w-52 -ml-3 sm:-ml-4 ${className}`}
    >
      <img
        src="/images/logo.png"
        alt="Hyganics Agrotech Pvt Ltd"
        className="w-full h-full object-contain scale-[2.25] translate-y-[1px] mix-blend-multiply"
      />
    </div>
  );
}
