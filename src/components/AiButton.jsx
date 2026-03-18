export default function AiButton({ data, onClick }) {
  const isGain = data.direction === 'gain'
  const sign = isGain ? '+' : ''

  return (
    <div className="mx-6 mt-5 mb-2">
      <button
        onClick={onClick}
        className="w-full text-left p-5 rounded-xl bg-gradient-to-r from-accent-teal/10 to-bg-tertiary border border-accent-teal/30 hover:border-accent-teal/60 transition-all cursor-pointer group"
      >
        <div className="flex items-start gap-4">
          {/* Sparkle icon */}
          <div className="w-10 h-10 rounded-lg bg-accent-teal/15 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 1L13.5 8.5L21 11L13.5 13.5L11 21L8.5 13.5L1 11L8.5 8.5L11 1Z" fill="#00d2a0" opacity="0.9" />
              <path d="M17 2L18 5L21 6L18 7L17 10L16 7L13 6L16 5L17 2Z" fill="#00d2a0" opacity="0.5" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-text-primary group-hover:text-accent-teal transition-colors">
              Why did my portfolio change?
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              AI-powered breakdown of your{' '}
              <span className={isGain ? 'text-positive font-medium' : 'text-negative font-medium'}>
                {sign}&euro;{Math.abs(data.absoluteReturn).toLocaleString('de-DE', { minimumFractionDigits: 2 })} {isGain ? 'gain' : 'loss'}
              </span>
            </p>
          </div>
          <div className="text-text-muted group-hover:text-accent-teal transition-colors mt-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 4l6 6-6 6" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  )
}
