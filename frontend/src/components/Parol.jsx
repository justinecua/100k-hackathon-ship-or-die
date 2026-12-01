import Star from './Star'

export default function Parol() {
  return (
    <>
      <path
        d="M-15 16L-22 38M-15 16L-10 38M15 16L10 38M15 16L22 38"
        className="stroke-pine"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cy="-6" r="32" className="fill-none stroke-berry" strokeWidth="5" />
      <Star y={-6} size={1.6} />
      <circle cy="-6" r="7" className="fill-berry" />
    </>
  )
}
