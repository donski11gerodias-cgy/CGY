import { SCENARIOS } from '../lib/projection.js';
import { Card, CardTitle } from './ui.jsx';

const DATA = [
  { key: 'conservative', rate: '10/wk · 80%', rows: ['₱2.2M', '₱3.9M', '₱3.2M', '₱13.6M', '498'] },
  { key: 'base', rate: '10→30/wk · 90%', rows: ['₱11.3M', '₱17.7M', '₱14.1M', '₱38.2M', '2,326'] },
  { key: 'aggressive', rate: '10→50/wk · 98%', rows: ['₱33.7M', '₱49.1M', '₱38.9M', '₱86.5M', '6,556'] },
];
const LABELS = ['Portfolio', 'Revenue', 'Net profit', 'Equity', 'Clients'];

export default function ScenarioCompare({ scenario }) {
  return (
    <Card className="px-5 pt-[18px] pb-5">
      <div className="flex items-baseline justify-between">
        <CardTitle title="Scenario comparison — Year 5" sub="Conservative reproduces the group's current run-rate — the trustworthy floor" />
        <span className="font-mono font-medium text-[10.5px] leading-none text-ink/60 uppercase">Selected: {SCENARIOS[scenario].label}</span>
      </div>
      <div className="grid grid-cols-3 gap-3.5 mt-3.5">
        {DATA.map((c) => {
          const sel = c.key === scenario;
          return (
            <div key={c.key} className={sel ? 'border-2 border-teal rounded-lg px-[15px] py-[13px] bg-white shadow-[0_2px_8px_rgba(63,156,146,.14)]' : 'border border-ink/[.12] rounded-lg px-4 py-3.5 bg-[#f8faf9]'}>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold leading-none">{SCENARIOS[c.key].label}</span>
                <span className={`font-mono font-medium text-[10px] leading-none ${sel ? 'text-[#2f7a71]' : 'text-ink/60'}`}>{c.rate}</span>
              </div>
              <dl className="grid grid-cols-[1fr_auto] gap-x-2.5 gap-y-1.5 mt-3 m-0">
                {LABELS.map((l, i) => (
                  <div key={l} className="contents">
                    <dt className="text-[11.5px] text-ink/60">{l}</dt>
                    <dd className={`m-0 font-mono text-[11.5px] text-right ${sel ? 'font-semibold' : 'font-medium'}`}>{c.rows[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
