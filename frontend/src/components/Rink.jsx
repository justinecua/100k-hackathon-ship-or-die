export default function Rink() {
  return (
    <>
      <ellipse cy="16" rx="84" ry="42" className="fill-wood" />
      <ellipse cy="10" rx="80" ry="38" className="fill-sea stroke-wall" strokeWidth="6" />
      <path
        d="M-46 8Q-18 -12 8 8T52 6M-28 24Q0 10 30 24"
        className="fill-none stroke-wave"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M-72 -6V-54M72 -6V-54" className="stroke-wood" strokeWidth="6" />
      <path d="M-72 -50Q0 -16 72 -50" className="fill-none stroke-ink" strokeWidth="3" />
      <g className="fill-gold">
        <circle cx="-40" cy="-36" r="6" />
        <circle cy="-31" r="6" />
        <circle cx="40" cy="-36" r="6" />
      </g>
    </>
  )
}
