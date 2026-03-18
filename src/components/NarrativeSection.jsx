export default function NarrativeSection({ narratives }) {
  return (
    <div>
      <h4 className="text-[13px] font-semibold text-text-primary mb-4">What changed this week</h4>
      <div className="space-y-2.5">
        {narratives.map((n, i) => (
          <div key={i} className="bg-[#1a1a1a] rounded-2xl overflow-hidden transition-all duration-300 hover:bg-[#222]">
            {/* Card header with icon */}
            <div className="p-4 pb-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <NarrativeIcon index={i} />
                </div>
                <div className="flex-1">
                  <h5 className="text-[13px] font-semibold text-text-primary leading-snug">{n.title}</h5>
                  <p className="text-[12.5px] text-text-secondary leading-relaxed mt-1.5">{n.body}</p>
                </div>
              </div>
            </div>

            {/* Evidence links as a subtle footer */}
            {n.evidence.length > 0 && (
              <div className="px-4 pb-3 pt-0 flex flex-wrap gap-2 ml-11">
                {n.evidence.map((e, j) => (
                  <a
                    key={j}
                    href={e.href}
                    onClick={(ev) => ev.preventDefault()}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent-teal bg-accent-teal/8 hover:bg-accent-teal/15 rounded-full px-3 py-1 transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4.5 7.5L10 2M10 2H6.5M10 2v3.5M8 6.5v3a.5.5 0 01-.5.5h-5a.5.5 0 01-.5-.5v-5a.5.5 0 01.5-.5H6" />
                    </svg>
                    {e.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function NarrativeIcon({ index }) {
  const icons = [
    // Chart/market
    <svg key="0" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#00d2a0" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 12l4-4 3 3 5-7" />
    </svg>,
    // Currency
    <svg key="1" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#00d2a0" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" />
      <path d="M5.5 6.5C5.5 5.67 6.62 5 8 5s2.5.67 2.5 1.5S9.38 8 8 8 5.5 8.67 5.5 9.5 6.62 11 8 11s2.5-.67 2.5-1.5" />
    </svg>,
    // Dividends
    <svg key="2" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#00d2a0" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 2v12M5 5l3-3 3 3" />
    </svg>,
    // Fees
    <svg key="3" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#00d2a0" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="4" width="12" height="8" rx="1.5" />
      <path d="M2 7h12" />
    </svg>,
  ]
  return icons[index % icons.length]
}
