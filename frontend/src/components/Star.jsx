const STAR = 'M0 -20L5 -7L19 -6L8 3L12 17L0 9L-12 17L-8 3L-19 -6L-5 -7Z'

export default function Star({ x = 0, y = 0, size = 1 }) {
  return (
    <path d={STAR} className="fill-gold" transform={`translate(${x} ${y}) scale(${size})`} />
  )
}
