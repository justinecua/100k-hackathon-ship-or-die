import Star from './Star'

export default function Tree() {
  return (
    <>
      <rect x="-9" y="28" width="18" height="24" className="fill-wood" />
      <path d="M-62 36L0 -38L62 36Z" className="fill-pine-dark" />
      <path d="M-50 2L0 -66L50 2Z" className="fill-pine" />
      <path d="M-34 -34L0 -90L34 -34Z" className="fill-pine-dark" />
      <path
        d="M-40 24Q0 38 40 22M-30 -8Q0 6 30 -10M-19 -42Q0 -32 18 -43"
        className="fill-none stroke-gold"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="fill-berry">
        <circle cx="-25" cy="13" r="6" />
        <circle cx="20" cy="12" r="6" />
        <circle cx="-9" cy="-20" r="6" />
        <circle cx="15" cy="-26" r="5" />
      </g>
      <Star y={-94} size={1.2} />
      <rect x="28" y="30" width="26" height="22" className="fill-berry" />
      <path d="M41 30v22M28 40h26" className="stroke-gold" strokeWidth="4" />
    </>
  )
}
