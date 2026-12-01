export default function House({ x = 0, y = 0, size = 1, roof = 'fill-berry' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <rect x="14" y="-62" width="13" height="32" className="fill-wood" />
      <rect x="-32" y="-28" width="64" height="48" className="fill-wall" />
      <path d="M-44 -25L0 -66L44 -25Z" className={roof} />
      <path d="M-23 -45L0 -66L23 -45L10 -50L0 -44L-11 -51Z" className="fill-wave" />
      <rect x="-22" y="-13" width="16" height="16" className="fill-gold" />
      <rect x="6" y="-11" width="17" height="31" className="fill-wood" />
    </g>
  )
}
