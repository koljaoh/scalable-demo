export default function PortfolioHeader({ data }) {
  const isGain = data.direction === 'gain'
  const sign = isGain ? '+' : ''

  return (
    <div className="px-6 pt-8 pb-2">
      <div className="flex items-baseline gap-1">
        <span className="text-5xl font-bold tracking-tight">
          {Math.floor(data.portfolioValue).toLocaleString('de-DE')}
        </span>
        <span className="text-2xl font-bold text-text-secondary align-top">
          {(data.portfolioValue % 1).toFixed(2).substring(1)}
        </span>
        <span className="text-2xl text-text-secondary ml-1">&euro;</span>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <span className={`text-sm font-medium ${isGain ? 'text-positive' : 'text-negative'}`}>
          {sign}&euro;{Math.abs(data.absoluteReturn).toLocaleString('de-DE', { minimumFractionDigits: 2 })}
        </span>
        <span className={`text-sm ${isGain ? 'text-positive' : 'text-negative'}`}>
          ({sign}{data.percentReturn.toFixed(2)}%)
        </span>
        <span className="text-sm text-text-muted ml-1">This week</span>
      </div>
    </div>
  )
}
