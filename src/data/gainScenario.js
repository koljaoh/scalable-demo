export const gainScenario = {
  portfolioValue: 12847.32,
  currency: "EUR",
  absoluteReturn: 1134.82,
  percentReturn: 9.68,
  direction: "gain",
  cashBalance: 342.18,
  interestRate: "2.00% p.a.",
  chartPoints: [
    11700, 11650, 11720, 11680, 11750, 11800, 11770, 11830, 11900, 11870,
    11950, 12000, 11980, 12050, 12100, 12080, 12150, 12200, 12180, 12250,
    12320, 12300, 12380, 12450, 12420, 12500, 12600, 12650, 12700, 12847,
  ],
  holdings: [
    { name: "iShares Core MSCI World", ticker: "EUNL", qty: 42, value: 7240.56, change: 11.2 },
    { name: "Xtrackers MSCI EM", ticker: "XCS6", qty: 15, value: 2103.45, change: 5.8 },
    { name: "iShares EUR Corp Bond", ticker: "IBCS", qty: 20, value: 1980.13, change: 1.4 },
    { name: "Xetra Gold", ticker: "4GLD", qty: 8, value: 1181.00, change: 14.3 },
  ],
  breakdown: {
    total: 1134.82,
    factors: [
      { name: "Market Move", value: 842.00, color: "#22c55e", pct: 74.2 },
      { name: "FX Impact", value: 185.50, color: "#3b82f6", pct: 16.4 },
      { name: "Dividends", value: 147.32, color: "#a855f7", pct: 13.0 },
      { name: "Fees", value: -28.00, color: "#ef4444", pct: -2.5 },
      { name: "Rebalancing", value: -12.00, color: "#f97316", pct: -1.1 },
    ],
  },
  narratives: [
    {
      title: "Strong equity markets drove most of the gain",
      body: "The MSCI World index rose 2.3% this week, driven by strong US tech earnings. Your iShares Core MSCI World ETF contributed +\u20AC612 to your portfolio.",
      evidence: [
        { label: "MSCI World price history", href: "#" },
        { label: "EUNL daily prices", href: "#" },
      ],
    },
    {
      title: "Weakening EUR boosted USD-denominated holdings",
      body: "EUR/USD fell from 1.088 to 1.072 this week. Since ~60% of your portfolio is in USD-denominated assets, the weaker euro added +\u20AC185.50 to your portfolio value.",
      evidence: [
        { label: "EUR/USD exchange rate", href: "#" },
      ],
    },
    {
      title: "Quarterly dividend from iShares Corp Bond",
      body: "iShares EUR Corp Bond ETF paid its quarterly distribution of \u20AC7.37 per share. With 20 shares, you received \u20AC147.32 (reinvested into your portfolio).",
      evidence: [
        { label: "IBCS distribution history", href: "#" },
        { label: "Reinvestment transaction", href: "#" },
      ],
    },
    {
      title: "Standard broker fees deducted",
      body: "The monthly PRIME+ broker flat fee of \u20AC4.99 was charged, plus \u20AC23.01 in ETF product costs accrued this period.",
      evidence: [
        { label: "Fee schedule", href: "#" },
      ],
    },
  ],
}
