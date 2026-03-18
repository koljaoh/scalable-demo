export const lossScenario = {
  portfolioValue: 9214.67,
  currency: "EUR",
  absoluteReturn: -785.33,
  percentReturn: -7.85,
  direction: "loss",
  cashBalance: 512.40,
  interestRate: "2.00% p.a.",
  chartPoints: [
    10000, 10050, 9980, 10020, 9950, 9900, 9920, 9850, 9800, 9830,
    9750, 9700, 9720, 9650, 9600, 9620, 9550, 9500, 9520, 9450,
    9400, 9420, 9350, 9300, 9320, 9280, 9250, 9230, 9220, 9214,
  ],
  holdings: [
    { name: "iShares Core MSCI World", ticker: "EUNL", qty: 42, value: 5840.22, change: -10.4 },
    { name: "Xtrackers MSCI EM", ticker: "XCS6", qty: 15, value: 1632.10, change: -18.2 },
    { name: "iShares EUR Corp Bond", ticker: "IBCS", qty: 20, value: 1890.55, change: -3.2 },
    { name: "Xetra Gold", ticker: "4GLD", qty: 8, value: 1351.80, change: 2.1 },
  ],
  breakdown: {
    total: -785.33,
    factors: [
      { name: "Market Move", value: -920.00, color: "#22c55e", pct: -117.1 },
      { name: "FX Impact", value: -112.50, color: "#3b82f6", pct: -14.3 },
      { name: "Dividends", value: 62.17, color: "#a855f7", pct: 7.9 },
      { name: "Fees", value: -35.00, color: "#ef4444", pct: -4.5 },
      { name: "Rebalancing", value: 220.00, color: "#f97316", pct: 28.0 },
    ],
  },
  narratives: [
    {
      title: "Emerging market selloff hit your portfolio hardest",
      body: "MSCI Emerging Markets dropped 6.1% this week after China announced new tech sector regulations. Your Xtrackers EM ETF lost -\u20AC397. Developed markets also fell 2.8% on rising rate expectations.",
      evidence: [
        { label: "MSCI EM index data", href: "#" },
        { label: "China tech regulation news", href: "#" },
        { label: "XCS6 daily prices", href: "#" },
      ],
    },
    {
      title: "Strengthening EUR amplified losses on USD assets",
      body: "EUR/USD rose from 1.065 to 1.082, meaning your USD-denominated holdings lost additional value when converted back to EUR. This added -\u20AC112.50 to the decline.",
      evidence: [
        { label: "EUR/USD exchange rate", href: "#" },
      ],
    },
    {
      title: "Automatic rebalancing cushioned further losses",
      body: "Your savings plan executed on Tuesday, buying MSCI World shares at a 4.2% lower price than the previous week. This rebalancing is estimated to have cushioned losses by +\u20AC220 compared to holding the previous allocation.",
      evidence: [
        { label: "Savings plan execution", href: "#" },
        { label: "Rebalancing trade log", href: "#" },
      ],
    },
    {
      title: "Gold position provided a partial hedge",
      body: "Xetra Gold rose 2.1% as investors sought safe havens, offsetting some equity losses. Your gold position gained +\u20AC27.80.",
      evidence: [
        { label: "Gold spot price", href: "#" },
        { label: "4GLD price chart", href: "#" },
      ],
    },
  ],
}
