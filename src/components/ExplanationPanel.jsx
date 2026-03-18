import { useEffect } from 'react'
import BreakdownBar from './BreakdownBar'
import NarrativeSection from './NarrativeSection'

export default function ExplanationPanel({ data, isOpen, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const isGain = data.direction === 'gain'
  const sign = isGain ? '+' : ''

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-xl bg-[#0d0d0d] z-50 shadow-2xl transition-transform duration-300 ease-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header - mimics Scalable's back-arrow + centered title */}
        <div className="sticky top-0 bg-[#0d0d0d]/95 backdrop-blur-sm z-10">
          <div className="flex items-center justify-between px-5 py-4">
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 4l-6 6 6 6" />
              </svg>
            </button>
            <span className="text-[15px] font-semibold text-text-primary">Portfolio Breakdown</span>
            <div className="w-9" />
          </div>
          {/* Teal progress bar accent */}
          <div className="h-[2px] w-full bg-accent-teal/30">
            <div className="h-full bg-accent-teal" style={{ width: '100%' }} />
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-5 space-y-5">

          {/* Hero summary card with ring chart */}
          <div className="bg-[#1a1a1a] rounded-2xl p-5">
            <div className="flex items-center gap-1.5 mb-4">
              <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
                <path d="M11 1L13.5 8.5L21 11L13.5 13.5L11 21L8.5 13.5L1 11L8.5 8.5L11 1Z" fill="#00d2a0" />
              </svg>
              <span className="text-xs font-medium text-accent-teal tracking-wide">AI-Powered Analysis</span>
            </div>

            <div className="flex items-center gap-5">
              {/* Ring chart */}
              <div className="relative flex-shrink-0">
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#2a2a2a" strokeWidth="6" />
                  <circle
                    cx="40" cy="40" r="34"
                    fill="none"
                    stroke={isGain ? '#00d2a0' : '#ef4444'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.min(Math.abs(data.percentReturn) / 15 * 213.6, 213.6)} 213.6`}
                    transform="rotate(-90 40 40)"
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-sm font-bold ${isGain ? 'text-positive' : 'text-negative'}`}>
                    {sign}{data.percentReturn.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[13px] text-text-muted mb-1">Weekly change</p>
                <p className={`text-2xl font-bold ${isGain ? 'text-positive' : 'text-negative'}`}>
                  {sign}&euro;{Math.abs(data.absoluteReturn).toLocaleString('de-DE', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-text-muted mt-1">
                  Portfolio: &euro;{data.portfolioValue.toLocaleString('de-DE', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>

          {/* Factor breakdown */}
          <BreakdownBar breakdown={data.breakdown} isGain={isGain} />

          {/* Narratives */}
          <NarrativeSection narratives={data.narratives} />

          {/* Disclaimer */}
          <div className="bg-[#1a1a1a] rounded-2xl p-4">
            <p className="text-[11px] text-text-muted leading-relaxed">
              This breakdown is for informational purposes only and does not constitute personalized investment advice.
              Past performance is not indicative of future results. The decomposition is based on approximate factor
              attribution models and may not capture all sources of portfolio value change.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
