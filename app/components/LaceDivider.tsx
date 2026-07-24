export default function LaceDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-5 w-32 text-pink-300 ${className}`}
      viewBox="0 0 120 20"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 10 Q10 0,20 10 T40 10 T60 10 T80 10 T100 10 T120 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="10" cy="10" r="2" fill="currentColor" />
      <circle cx="30" cy="10" r="2" fill="currentColor" />
      <circle cx="50" cy="10" r="2" fill="currentColor" />
      <circle cx="70" cy="10" r="2" fill="currentColor" />
      <circle cx="90" cy="10" r="2" fill="currentColor" />
      <circle cx="110" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}
