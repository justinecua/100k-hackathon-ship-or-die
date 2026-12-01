export default function PathGroup({ paths, ...props }) {
  return (
    <g {...props}>
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  )
}
