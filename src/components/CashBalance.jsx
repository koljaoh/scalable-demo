export default function CashBalance({ data }) {
  return (
    <div className="mx-6 px-5 py-4 bg-bg-tertiary rounded-xl flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-text-primary mb-1">Cash</h3>
        <div className="flex items-center gap-3">
          <span className="text-lg font-medium text-text-secondary">
            &euro;{data.cashBalance.toLocaleString('de-DE', { minimumFractionDigits: 2 })}
          </span>
          <span className="text-xs bg-bg-hover text-text-muted px-2 py-0.5 rounded-full">
            {data.interestRate}
          </span>
        </div>
      </div>
      <div className="w-8 h-8 flex items-center justify-center text-text-muted">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 3l5 5-5 5" />
        </svg>
      </div>
    </div>
  )
}
