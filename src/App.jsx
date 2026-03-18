import { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import TopNav from './components/TopNav'
import PortfolioHeader from './components/PortfolioHeader'
import PortfolioChart from './components/PortfolioChart'
import CashBalance from './components/CashBalance'
import AiButton from './components/AiButton'
import HoldingsList from './components/HoldingsList'
import ExplanationPanel from './components/ExplanationPanel'
import { gainScenario } from './data/gainScenario'
import { lossScenario } from './data/lossScenario'

export default function App() {
  const [scenario, setScenario] = useState('gain')
  const [panelOpen, setPanelOpen] = useState(false)

  const data = scenario === 'gain' ? gainScenario : lossScenario

  const handleToggle = useCallback(() => {
    setPanelOpen(false)
    setScenario((s) => (s === 'gain' ? 'loss' : 'gain'))
  }, [])

  const handleClosePanel = useCallback(() => {
    setPanelOpen(false)
  }, [])

  return (
    <div className="flex min-h-screen bg-bg-secondary">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <TopBar scenario={scenario} onToggle={handleToggle} />
        <TopNav />
        <PortfolioHeader data={data} />
        <PortfolioChart data={data} />
        <AiButton data={data} onClick={() => setPanelOpen(true)} />
        <CashBalance data={data} />
        <HoldingsList data={data} />
        <div className="h-12" />
      </main>
      <ExplanationPanel data={data} isOpen={panelOpen} onClose={handleClosePanel} />
    </div>
  )
}
