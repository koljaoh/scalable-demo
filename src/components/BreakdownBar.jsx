export default function BreakdownBar({ breakdown, isGain }) {
  const maxAbs = Math.max(...breakdown.factors.map((f) => Math.abs(f.value)))

  return (
    <div>
      <h4 className="text-[13px] font-semibold text-text-primary mb-4">Contribution Breakdown</h4>

      <div className="space-y-2.5">
        {breakdown.factors.map((f) => {
          const pct = Math.abs(f.value) / maxAbs
          const isPositive = f.value >= 0
          return (
            <div
              key={f.name}
              className="bg-[#1a1a1a] rounded-xl p-3.5 flex items-center gap-3.5 transition-all duration-300 hover:bg-[#222]"
            >
              {/* Circular indicator */}
              <div className="relative flex-shrink-0">
                <svg width="44" height="44" viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="#2a2a2a" strokeWidth="3.5" />
                  <circle
                    cx="22" cy="22" r="18"
                    fill="none"
                    stroke={f.color}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={`${pct * 113.1} 113.1`}
                    transform="rotate(-90 22 22)"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <FactorIcon name={f.name} color={f.color} />
                </div>
              </div>

              {/* Label + description */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-primary">{f.name}</span>
                  <span className={`text-sm font-semibold tabular-nums ${isPositive ? 'text-positive' : 'text-negative'}`}>
                    {isPositive ? '+' : ''}&euro;{Math.abs(f.value).toLocaleString('de-DE', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-xs text-text-muted">{getFactorDescription(f.name)}</span>
                  <span className="text-xs text-text-muted tabular-nums">
                    {isPositive ? '+' : ''}{f.pct.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Chevron */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" className="flex-shrink-0">
                <path d="M6 4l4 4-4 4" />
              </svg>
            </div>
          )
        })}
      </div>

      {/* Net total */}
      <div className="mt-3 bg-[#1a1a1a] rounded-xl p-3.5 flex items-center justify-between border border-accent-teal/20">
        <div className="flex items-center gap-3">
          <div className="w-[44px] h-[44px] rounded-full bg-accent-teal/10 flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#00d2a0" strokeWidth="2" strokeLinecap="round">
              <path d="M4 10h12M10 4v12" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-text-primary">Net Change</span>
        </div>
        <span className={`text-base font-bold tabular-nums ${breakdown.total >= 0 ? 'text-positive' : 'text-negative'}`}>
          {breakdown.total >= 0 ? '+' : ''}&euro;{Math.abs(breakdown.total).toLocaleString('de-DE', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  )
}

function FactorIcon({ name, color }) {
  const style = { color }
  const cn = "w-4 h-4"
  switch (name) {
    case 'Market Move':
      return (
        <svg className={cn} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <path d="M2 12l4-4 3 3 5-7" />
        </svg>
      )
    case 'FX Impact':
      return (
        <svg className={cn} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <circle cx="6" cy="8" r="4" />
          <circle cx="10" cy="8" r="4" />
        </svg>
      )
    case 'Dividends':
      return (
        <svg className={cn} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <path d="M8 2v12M5 5l3-3 3 3M4 14h8" />
        </svg>
      )
    case 'Fees':
      return (
        <svg className={cn} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <rect x="2" y="4" width="12" height="8" rx="1.5" />
          <path d="M2 7h12" />
        </svg>
      )
    case 'Rebalancing':
      return (
        <svg className={cn} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
          <path d="M2 8h3l2-4 2 8 2-4h3" />
        </svg>
      )
    default:
      return <span className="text-xs font-bold" style={style}>?</span>
  }
}

function getFactorDescription(name) {
  switch (name) {
    case 'Market Move': return 'Equity & bond price changes'
    case 'FX Impact': return 'Currency exchange effects'
    case 'Dividends': return 'Distributions received'
    case 'Fees': return 'Broker & product costs'
    case 'Rebalancing': return 'Portfolio reallocation'
    default: return ''
  }
}
