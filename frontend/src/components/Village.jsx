import House from './House'

export default function Village() {
  return (
    <>
      <House x={0} y={-22} size={0.85} roof="fill-pine-dark" />
      <House x={-46} y={26} />
      <House x={46} y={30} size={0.95} roof="fill-ink" />
    </>
  )
}
