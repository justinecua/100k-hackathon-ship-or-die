export default function Church() {
  return (
    <>
      <rect x="-22" y="-22" width="90" height="72" className="fill-wall" />
      <path d="M-30 -18L-10 -58H56L78 -18Z" className="fill-berry" />
      <path d="M-10 -58H56L63 -45H-17Z" className="fill-wave" />
      <rect x="-66" y="-58" width="50" height="108" className="fill-wall" />
      <path d="M-74 -56L-41 -104L-8 -56Z" className="fill-berry" />
      <path
        d="M-41 -130v28M-50 -121h18"
        className="fill-none stroke-wood"
        strokeWidth="5"
      />
      <path d="M-52 50V20a11 11 0 0 1 22 0V50Z" className="fill-wood" />
      <circle cx="-41" cy="-30" r="9" className="fill-gold" />
      <path d="M0 26V4a8 8 0 0 1 16 0V26ZM34 26V4a8 8 0 0 1 16 0V26Z" className="fill-gold" />
    </>
  )
}
