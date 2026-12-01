import Star from './Star'

export default function Workshop() {
  return (
    <>
      <rect x="-68" y="-22" width="136" height="72" className="fill-wall" />
      <path d="M-80 -18L-56 -66H56L80 -18Z" className="fill-pine-dark" />
      <path d="M-56 -66H56L63 -52H-63Z" className="fill-wave" />
      <rect x="-18" y="2" width="36" height="48" className="fill-wood" />
      <rect x="-54" y="0" width="24" height="22" className="fill-gold" />
      <rect x="30" y="0" width="24" height="22" className="fill-gold" />
      <circle cy="-40" r="25" className="fill-berry" />
      <Star y={-40} />
    </>
  )
}
