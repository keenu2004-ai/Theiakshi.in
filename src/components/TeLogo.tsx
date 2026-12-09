export default function TeLogo({ className = 'h-7 w-7 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer open black C/E loop */}
      <path
        d="M28.5 13.2C28.5 6.8 3.5 6.8 3.5 14v4c0 7.2 25 7.2 25 1.2"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="butt"
      />
      {/* Red lowercase t stem and hook */}
      <path
        d="M8.5 7.8v10.4c0 4.6 13.2 4.6 13.2.6"
        stroke="#D90429"
        strokeWidth="2.5"
        strokeLinecap="butt"
      />
      {/* Red t crossbar / center E bar */}
      <path
        d="M5.2 13.2h24.6"
        stroke="#D90429"
        strokeWidth="2.2"
        strokeLinecap="butt"
      />
    </svg>
  )
}
