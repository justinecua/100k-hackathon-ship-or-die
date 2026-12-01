export default function GiftBox() {
  return (
    <>
      <rect x="-30" y="-12" width="60" height="44" rx="3" className="fill-berry" />
      <rect x="-36" y="-24" width="72" height="16" rx="3" className="fill-berry" />
      <path d="M-36 -8H36" className="stroke-wall" strokeWidth="2" />
      <path d="M0 -24V32" className="stroke-gold" strokeWidth="10" />
      <path
        d="M0 -25C-30 -46 -34 -20 0 -25C34 -20 30 -46 0 -25Z"
        className="fill-none stroke-gold"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </>
  )
}
