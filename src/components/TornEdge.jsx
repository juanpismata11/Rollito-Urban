// Borde de papel roto (Pilar 1). Determinista para que no "brinque" entre renders.
function tornPath(seed, w = 1200, h = 28) {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  let d = `M0 ${h} L0 ${h * 0.5}`
  let x = 0
  while (x < w) {
    x += 10 + rnd() * 26
    const y = h * 0.15 + rnd() * h * 0.7
    d += ` L${Math.min(x, w).toFixed(1)} ${y.toFixed(1)}`
  }
  d += ` L${w} ${h} Z`
  return d
}

export default function TornEdge({ color = 'var(--pink-paper)', flip = false, seed = 7, height = 28, className }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      style={{
        display: 'block',
        width: '100%',
        height,
        transform: flip ? 'scaleY(-1)' : undefined,
        marginBottom: flip ? 0 : -1,
        marginTop: flip ? -1 : 0,
        position: 'relative',
        zIndex: 1,
      }}
    >
      <path d={tornPath(seed)} fill={color} />
    </svg>
  )
}
