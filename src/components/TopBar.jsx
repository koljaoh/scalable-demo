export default function TopBar({ scenario, onToggle }) {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      {/* Left: Broker badge */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accent-teal/20 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#00d2a0" strokeWidth="1.5">
            <rect x="1.5" y="3.5" width="15" height="11" rx="2" />
            <path d="M1.5 5.5L9 10.5L16.5 5.5" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-text-primary">Broker</h1>
          <span className="text-xs text-text-muted">FREE</span>
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3">
        {/* Reload Demo button */}
        <button
          onClick={onToggle}
          className="px-4 py-2 bg-negative/90 hover:bg-negative text-white text-sm font-medium rounded-full transition-colors cursor-pointer"
        >
          {scenario === 'gain' ? 'Switch to Loss Demo' : 'Switch to Gain Demo'}
        </button>

        {/* Settings gear */}
        <button className="w-9 h-9 rounded-full bg-bg-tertiary flex items-center justify-center text-text-secondary cursor-default">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="9" cy="9" r="2.5" />
            <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.1 3.1l1.4 1.4M13.5 13.5l1.4 1.4M3.1 14.9l1.4-1.4M13.5 4.5l1.4-1.4" />
          </svg>
        </button>

        {/* Search */}
        <div className="flex items-center gap-2 bg-bg-tertiary rounded-full px-4 py-2 w-56">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#6b6b80" strokeWidth="1.5">
            <circle cx="7" cy="7" r="5" />
            <path d="M11 11l3.5 3.5" />
          </svg>
          <span className="text-sm text-text-muted">Search or ask a question</span>
        </div>

        {/* Payments */}
        <button className="px-5 py-2 rounded-full border border-accent-teal text-accent-teal text-sm font-medium cursor-default">
          Payments
        </button>
      </div>
    </div>
  )
}
