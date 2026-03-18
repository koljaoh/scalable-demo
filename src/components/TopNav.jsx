const tabs = ['Overview', 'Savings plans', 'Price alerts', 'Insights', 'Transactions']

export default function TopNav() {
  return (
    <div className="flex items-center gap-6 px-6 border-b border-bg-hover/40">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-default ${
            tab === 'Overview'
              ? 'border-accent-teal text-accent-teal'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          {tab}
        </button>
      ))}

      {/* Time period selector on the right */}
      <div className="ml-auto flex items-center gap-1 pb-3">
        {['1D', '1W', '1M', 'YTD', '1Y', 'Since buy'].map((period) => (
          <span
            key={period}
            className={`px-3 py-1 rounded-full text-xs font-medium cursor-default ${
              period === '1W'
                ? 'bg-accent-teal/20 text-accent-teal'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            {period}
          </span>
        ))}
      </div>
    </div>
  )
}
