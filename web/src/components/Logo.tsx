export default function Logo({ className = "" }: { className?: string }) {
  // simple, lightweight SVG placeholder logo
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Employee Portal logo"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#g)" />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fontSize="16"
        fontFamily="ui-sans-serif, system-ui"
        fill="white"
        fontWeight="700"
      >
        EP
      </text>
    </svg>
  );
}