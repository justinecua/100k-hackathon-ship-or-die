import Star from './Star'

export default function Market() {
  return (
    <>
      <path d="M-68 -24V50M68 -24V50" className="stroke-wood" strokeWidth="8" />
      <rect x="-62" y="14" width="124" height="36" className="fill-wood" />
      <rect x="-68" y="8" width="136" height="10" className="fill-wall" />
      <g className="fill-gold">
        <circle cx="-38" cy="3" r="10" />
        <circle cx="-13" cy="3" r="10" />
      </g>
      <path d="M12 8V-8H28V8ZM34 8V-8H50V8Z" className="fill-berry" />
      <path d="M-80 -24L-60 -66H60L80 -24Z" className="fill-berry" />
      <path
        d="M-48 -24L-36 -66H-12L-16 -24ZM16 -24L12 -66H36L48 -24Z"
        className="fill-wall"
      />
      <Star y={-76} size={0.9} />
    </>
  )
}
