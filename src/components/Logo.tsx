export default function Logo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />
      <path
        d="M6 8 L14 22 L22 8"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="square"
        fill="none"
      />
      <rect x="13" y="13" width="2" height="2" fill="var(--color-magenta)" />
    </svg>
  );
}
