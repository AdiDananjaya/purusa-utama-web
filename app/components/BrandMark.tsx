type BrandMarkProps = {
  className?: string;
  tone?: "clay" | "cream";
};

export default function BrandMark({ className = "h-9 w-9", tone = "clay" }: BrandMarkProps) {
  const isClay = tone === "clay";

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="12" fill={isClay ? "#D96C45" : "#FCFAF5"} />
      <g fill={isClay ? "#FCFAF5" : "#1E3B32"}>
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="20"
            cy="12.6"
            rx="4"
            ry="6.6"
            transform={`rotate(${angle} 20 20)`}
          />
        ))}
      </g>
      <circle cx="20" cy="20" r="2.4" fill={isClay ? "#111815" : "#D96C45"} />
    </svg>
  );
}
