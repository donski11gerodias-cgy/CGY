import { SCENARIOS } from '../lib/projection.js';

export default function Header({ scenario, onScenario }) {
  return (
    <header className="flex items-center justify-between gap-6 px-7 py-4 bg-white border-b border-ink/10">
      <div className="flex items-baseline gap-3">
        <h1 className="text-lg font-semibold leading-tight">Dashboard</h1>
        <div className="text-xs text-ink/60">Trust Innove Microfinance — CGY Group · consolidated</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-[7px] border border-ink/[.14] rounded-md bg-page">
          <span className="eyebrow text-[9.5px] leading-none">As of</span>
          <span className="text-[12.5px] font-medium leading-none">6 Sep 2026 · Week 39</span>
        </div>
        <label className="flex items-center gap-2 px-3 py-[7px] border border-teal rounded-md bg-white shadow-sm">
          <span className="eyebrow text-[9.5px] leading-none">Scenario</span>
          <select
            value={scenario}
            onChange={(e) => onScenario(e.target.value)}
            className="bg-transparent text-[12.5px] font-semibold leading-none text-ink outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-teal rounded"
          >
            {Object.entries(SCENARIOS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2 py-1.5 pr-3 pl-1.5 rounded-full bg-page">
          <span className="w-[26px] h-[26px] rounded-full bg-deep text-white text-[11px] font-semibold grid place-items-center">CG</span>
          <span className="text-xs font-medium">Admin / Partner</span>
        </div>
      </div>
    </header>
  );
}
