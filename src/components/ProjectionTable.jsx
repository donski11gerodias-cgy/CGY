import { Card } from './ui.jsx';

const COLS = [
  ['PERIOD', 'label', 'text-left font-semibold text-ink'],
  ['DISBURSED', 'disbursed', 'text-ink/75'],
  ['REVENUE', 'revenue', 'text-ink/75'],
  ['OPEX', 'opex', 'text-ink/60'],
  ['LOAN LOSS', 'loss', 'text-ink/60'],
  ['NET PROFIT', 'net', 'font-semibold text-ink'],
  ['PORTFOLIO', 'portfolio', 'text-ink/75'],
  ['FUNDING BAL.', 'funding', 'text-[#b3600c]'],
  ['EQUITY', 'equity', 'font-semibold text-ink'],
  ['CLIENTS', 'clients', 'text-ink/75'],
];

export default function ProjectionTable({ d }) {
  const label = d.s.c.label;
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-5 py-[15px] border-b border-ink/10">
        <div>
          <h2 className="text-[13.5px] font-semibold leading-tight">Five-year projection — {label}</h2>
          <p className="text-[11.5px] leading-snug text-ink/60 mt-[3px]">Recomputed from Assumptions on every change · weekly engine aggregated to years</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="text-[11px] font-medium px-3 py-[7px] border border-ink/[.14] rounded-md hover:bg-page">Monthly view</button>
          <button type="button" className="text-[11px] font-medium text-white px-3 py-[7px] bg-deep rounded-md hover:bg-ink">Export board pack</button>
        </div>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-page">
            {COLS.map(([h, , cls], i) => (
              <th key={h} scope="col" className={`py-[9px] font-mono font-semibold text-[9.5px] leading-none tracking-[.08em] text-ink/60 border-b border-ink/10 ${i === 0 ? 'text-left pl-5 pr-3.5' : i === COLS.length - 1 ? 'text-right pl-3.5 pr-5' : 'text-right px-3.5'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {d.years.map((y) => (
            <tr key={y.label}>
              {COLS.map(([, k, cls], i) => (
                <td key={k} className={`py-[11px] text-xs leading-none border-b border-ink/[.07] ${i === 0 ? 'font-sans pl-5 pr-3.5' : `font-mono text-right ${i === COLS.length - 1 ? 'pl-3.5 pr-5' : 'px-3.5'}`} ${cls}`}>{y[k]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
