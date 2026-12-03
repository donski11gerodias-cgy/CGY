import { useMemo, useState } from 'react';
import { derive } from './lib/projection.js';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Kpis from './components/Kpis.jsx';
import { PortfolioChart, FundingCard, TierLadder, RevenueChart, EquityChart } from './components/Charts.jsx';
import ProjectionTable from './components/ProjectionTable.jsx';
import ScenarioCompare from './components/ScenarioCompare.jsx';

export default function App() {
  const [scenario, setScenario] = useState('base');
  const d = useMemo(() => derive(scenario), [scenario]);

  return (
    <div className="grid grid-cols-[232px_1fr] min-h-screen bg-page">
      <Sidebar />
      <div className="flex flex-col min-w-0">
        <Header scenario={scenario} onScenario={setScenario} />
        <main className="flex flex-col gap-5 px-7 pt-[22px] pb-7">
          <Kpis />
          <div className="grid grid-cols-[1fr_372px] gap-4">
            <PortfolioChart d={d} />
            <div className="flex flex-col gap-4">
              <FundingCard d={d} />
              <TierLadder />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <RevenueChart d={d} />
            <EquityChart d={d} />
          </div>
          <ProjectionTable d={d} />
          <ScenarioCompare scenario={scenario} />
        </main>
      </div>
    </div>
  );
}
