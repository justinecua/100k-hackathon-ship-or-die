export default function Ampao() {
  return (
    <>
      <rect x="-25" y="-38" width="50" height="72" rx="5" className="fill-berry" />
      <path
        d="M-25 -33L0 -12L25 -33"
        className="fill-none stroke-wall"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cy="-8" r="11" className="fill-gold" />
      <path d="M-12 18H12" className="stroke-gold" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}
