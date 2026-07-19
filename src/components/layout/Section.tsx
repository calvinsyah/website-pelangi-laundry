import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "white" | "surface-tint" | "primary";
  hasWave?: boolean;
}

export function Section({
  children,
  className = "",
  id,
  bg = "white",
  hasWave = false,
}: SectionProps) {
  const bgColors = {
    white: "bg-white",
    "surface-tint": "bg-surface-tint",
    primary: "bg-primary text-white",
  };

  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 overflow-hidden ${bgColors[bg]} ${className}`}
    >
      {/* Decorative Wave (Optional) */}
      {hasWave && bg !== "primary" && (
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none -translate-y-1/2 translate-x-1/4">
          <svg
            width="400"
            height="400"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-accent"
          >
            <path
              d="M0 50 Q 25 25 50 50 T 100 50"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              transform="scale(2) translate(-25, 0)"
            />
            <path
              d="M0 60 Q 25 35 50 60 T 100 60"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              transform="scale(2) translate(-25, 0)"
            />
            <path
              d="M0 70 Q 25 45 50 70 T 100 70"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              transform="scale(2) translate(-25, 0)"
            />
          </svg>
        </div>
      )}

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {children}
      </div>
    </section>
  );
}
