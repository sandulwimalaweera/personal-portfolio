type Point = [number, number]

// Trace one elevation around a peak. Shifting the centre with elevation
// produces slopes with uneven spacing instead of concentric ripples.
function elevationPath(level: number, phase: number) {
  const radius = 15 + level * 14
  const points: Point[] = Array.from({ length: 52 }, (_, index) => {
    const angle = index * Math.PI * 2 / 52
    const shape = 1
      + 0.18 * Math.sin(angle * 2 + phase)
      + 0.12 * Math.sin(angle * 3 - radius / 450)
      + 0.07 * Math.cos(angle * 5 + phase + radius / 260)
      + 0.025 * Math.sin(angle * 8 - phase)
    return [
      radius * (Math.cos(angle) * shape + 0.13),
      radius * (Math.sin(angle) * shape * 0.76 - 0.19),
    ]
  })

  // Join successive midpoints using each sampled point as a control point.
  const last = points[points.length - 1]
  const first = points[0]
  let path = `M${((last[0] + first[0]) / 2).toFixed(1)} ${((last[1] + first[1]) / 2).toFixed(1)}`
  points.forEach(([x, y], index) => {
    const next = points[(index + 1) % points.length]
    path += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + next[0]) / 2).toFixed(1)} ${((y + next[1]) / 2).toFixed(1)}`
  })
  return path + 'Z'
}

const peaks = [
  { transform: 'translate(18 395) rotate(-26)', phase: 0.8 },
  { transform: 'translate(1432 90) rotate(151)', phase: 2.4 },
].map(peak => ({
  transform: peak.transform,
  paths: Array.from({ length: 30 }, (_, level) => elevationPath(level, peak.phase)),
}))

export function ContourBackdrop() {
  return (
    <svg
      className="contour-backdrop"
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--contour-color, #43867f)"
    >
      {peaks.map(peak => (
        <g key={peak.transform} transform={peak.transform}>
          {peak.paths.map((path, index) => (
            <path
              key={index}
              d={path}
              vectorEffect="non-scaling-stroke"
              strokeWidth={index % 5 === 0 ? 1.05 : 0.75}
              opacity={index % 5 === 0 ? 0.55 : 0.34}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
