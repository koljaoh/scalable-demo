export default function HoldingsList({ data }) {
  return (
    <div className="mx-6 mt-4">
      <h3 className="text-sm font-semibold text-text-primary mb-3">Portfolio</h3>
      <div className="bg-bg-tertiary rounded-xl overflow-hidden">
        {data.holdings.map((holding, i) => (
          <div
            key={holding.ticker}
            className={`flex items-center justify-between px-5 py-3.5 ${
              i < data.holdings.length - 1 ? 'border-b border-bg-hover/40' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-bg-hover flex items-center justify-center text-xs font-bold text-text-secondary">
                {holding.ticker.slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-medium text-text-primary">{holding.name}</div>
                <div className="text-xs text-text-muted">{holding.qty} shares &middot; {holding.ticker}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-text-primary">
                &euro;{holding.value.toLocaleString('de-DE', { minimumFractionDigits: 2 })}
              </div>
              <div className={`text-xs font-medium ${holding.change >= 0 ? 'text-positive' : 'text-negative'}`}>
                {holding.change >= 0 ? '+' : ''}{holding.change.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
