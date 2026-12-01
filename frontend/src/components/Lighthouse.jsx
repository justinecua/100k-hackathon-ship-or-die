export default function Lighthouse() {
  return (
    <>
      <ellipse cy="48" rx="58" ry="14" className="fill-rock" />
      <path d="M-28 48L-18 -62H18L28 48Z" className="fill-wall" />
      <path d="M-24 8L-21.5 -20H21.5L24 8ZM-28 48L-26 28H26L28 48Z" className="fill-berry" />
      <rect x="-16" y="-88" width="32" height="26" className="fill-gold" />
      <path d="M-26 -62H26" className="stroke-ink" strokeWidth="7" />
      <path d="M-24 -86L0 -112L24 -86Z" className="fill-berry" />
      <path
        d="M-30 -78L-62 -88M-30 -70H-64M30 -78L62 -88M30 -70H64"
        className="stroke-gold"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  )
}
