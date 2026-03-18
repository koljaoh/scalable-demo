export default function PortfolioChart({ data }) {
  const points = data.chartPoints
  const min = Math.min(...points) * 0.998
  const max = Math.max(...points) * 1.002
  const w = 800
  const h = 200

  const toX = (i) => (i / (points.length - 1)) * w
  const toY = (v) => h - ((v - min) / (max - min)) * h

  const linePath = points.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(v)}`).join(' ')
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`

  const isGain = data.direction === 'gain'
  const gradientId = isGain ? 'gradGain' : 'gradLoss'
  const strokeColor = isGain ? '#00d2a0' : '#ef4444'
  const gradientColor = isGain ? '#00d2a0' : '#ef4444'

  return (
    <div className="px-6 py-4">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={gradientColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={gradientColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
