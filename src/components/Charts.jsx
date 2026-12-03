import { path, money } from '../lib/projection.js';
import { Card, CardTitle, YearAxis } from './ui.jsx';

const grid = 'rgba(22,50,58,.08)';

export function PortfolioChart({ d }) {
  const { s, max } = d;
  const label = s.c.label;
  const W = 1000, H = 250;
  const legend = 'flex items-center gap-[7px] text-[11px] leading-none text-ink/65';
  return (
    <Card className="px-5 pt-[18px] pb-3.5">
      <div className="flex items-start justify-between gap-4 mb-1.5">
        <CardTitle title="Running portfolio — 60-month projection" sub={`Rolling sum of the last 10 weeks of disbursements, amortised · ${label} scenario`} />
        <div className="flex items-baseline gap-2.5">
          <span className="eyebrow text-[9.5px] leading-none">Year 5</span>
          <span className="text-xl font-semibold leading-none">{money(s.port[59])}</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="250" preserveAspectRatio="none" className="block overflow-visible" role="img" aria-label={`Running portfolio projection, ${label}, reaching ${money(s.port[59])} in year 5`}>
        <defs>
          <linearGradient id="pgrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3f9c92" stopOpacity=".34" />
            <stop offset="1" stopColor="#3f9c92" stopOpacity=".02" />
          </linearGradient>
        </defs>
        {[0, 62, 125, 187].map((y) => <line key={y} x1="0" y1={y} x2={W} y2={y} stroke={grid} />)}
        <line x1="0" y1="250" x2={W} y2="250" stroke="rgba(22,50,58,.18)" />
        {[200, 400, 600, 800].map((x) => <line key={x} x1={x} y1="0" x2={x} y2={H} stroke="rgba(22,50,58,.06)" />)}
        <path d={path(s.port, W, H, max, true)} fill="url(#pgrad)" />
        <path d={path(s.ghost, W, H, max)} fill="none" stroke="rgba(22,50,58,.22)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={path(s.port, W, H, max)} fill="none" stroke="#3f9c92" strokeWidth="2.5" />
        <line x1="150" y1="0" x2="150" y2={H} stroke="#ee8724" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <YearAxis between labels={['YEAR 1', 'YEAR 2', 'YEAR 3', 'YEAR 4', 'YEAR 5']} />
      <div className="flex gap-5 mt-3 pt-3 border-t border-ink/[.08]">
        <span className={legend}><span className="w-3.5 h-[2.5px] bg-teal" />{label} portfolio</span>
        <span className={legend}><span className="w-3.5 h-0 border-t-[1.5px] border-dashed border-ink/40" />Conservative floor</span>
        <span className={legend}><span className="w-0 h-3 border-l-[1.5px] border-dashed border-accent" />Today — week 39</span>
      </div>
    </Card>
  );
}

export function FundingCard({ d }) {
  const { s } = d;
  return (
    <Card className="px-5 pt-[18px] pb-3.5">
      <CardTitle title="Working-capital line" sub="Auto-draw when cash is short, auto-repay from surplus · 1.5%/month" />
      <div className="flex items-baseline gap-2 mt-3">
        <span className="text-2xl font-semibold leading-none">{money(s.c.peak)}</span>
        <span className="text-[11px] text-ink/60">peak · {s.c.peakM}</span>
      </div>
      <svg viewBox="0 0 320 96" width="100%" height="96" preserveAspectRatio="none" className="block mt-2.5" role="img" aria-label={`Funding balance peaking at ${money(s.c.peak)} in ${s.c.peakM}`}>
        <line x1="0" y1="96" x2="320" y2="96" stroke="rgba(22,50,58,.18)" />
        <path d={path(s.fund, 320, 96, s.c.peak * 1.15, true)} fill="rgba(238,135,36,.16)" />
        <path d={path(s.fund, 320, 96, s.c.peak * 1.15)} fill="none" stroke="#ee8724" strokeWidth="2" />
      </svg>
      <div className="flex justify-between mt-1.5 font-mono font-medium text-[9.5px] leading-none text-ink/60">
        <span>M1</span><span>FULLY REPAID {s.c.repaid}</span><span>M60</span>
      </div>
      <div className="mt-3 px-3 py-2.5 bg-[#fdf3e8] border-l-[3px] border-accent rounded-r-[5px] text-[11px] leading-snug font-medium text-[#8a4d0a]">
        Growth is constrained by placement capacity, not capital. After Year 2 the business self-funds.
      </div>
    </Card>
  );
}

const TIERS = [
  ['₱5,000', 57, 96, '#7ec8bb'],
  ['₱7,000', 26, 44, '#4faa9f'],
  ['₱8,000', 12, 21, '#3f9c92'],
  ['₱10,000', 4, 7, '#1f4650'],
];

export function TierLadder() {
  return (
    <Card className="px-5 pt-[18px] pb-4">
      <CardTitle title="Loan tier ladder" sub="Active clients by tier · graduation on each renewal" />
      <ul className="flex flex-col gap-[9px] mt-3.5 list-none p-0 m-0">
        {TIERS.map(([tier, pct, n, color]) => (
          <li key={tier} className="grid grid-cols-[64px_1fr_34px] items-center gap-2.5">
            <span className="font-mono font-medium text-[11px]">{tier}</span>
            <span className="block h-3.5 rounded-[3px] bg-teal/[.14]">
              <span className="block h-3.5 rounded-[3px]" style={{ width: pct + '%', background: color }} />
            </span>
            <span className="font-mono font-semibold text-[11px] text-right">{n}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function RevenueChart({ d }) {
  const key = (c, t) => (
    <span className="flex items-center gap-1.5 text-[10.5px] leading-none text-ink/65"><span className="w-[9px] h-[9px] rounded-sm" style={{ background: c }} />{t}</span>
  );
  return (
    <Card className="px-5 pt-[18px] pb-3.5">
      <div className="flex items-start justify-between">
        <CardTitle title="Revenue vs. net profit" sub="Interest + fees + compassionate, less opex, losses and funding cost" />
        <div className="flex gap-3.5">{key('#7ec8bb', 'Revenue')}{key('#1f4650', 'Net profit')}</div>
      </div>
      <svg viewBox="0 0 520 200" width="100%" height="200" className="block mt-3" role="img" aria-label="Yearly revenue and net profit bars">
        <line x1="0" y1="200" x2="520" y2="200" stroke="rgba(22,50,58,.18)" />
        <line x1="0" y1="133" x2="520" y2="133" stroke="rgba(22,50,58,.07)" />
        <line x1="0" y1="66" x2="520" y2="66" stroke="rgba(22,50,58,.07)" />
        {d.bars.map((b, i) => (
          <g key={i}>
            <rect x={b.rx} y={b.ry} width={b.w} height={b.rh} fill="#7ec8bb" rx="2" />
            <rect x={b.nx} y={b.ny} width={b.w} height={b.nh} fill="#1f4650" rx="2" />
          </g>
        ))}
      </svg>
      <YearAxis labels={['Y1', 'Y2', 'Y3', 'Y4', 'Y5']} />
    </Card>
  );
}

export function EquityChart({ d }) {
  const { s, eqMax } = d;
  return (
    <Card className="px-5 pt-[18px] pb-3.5">
      <div className="flex items-start justify-between">
        <CardTitle title="Total equity" sub="₱1,010,000 paid-in capital plus retained profit · ₱0 dividends" />
        <div className="flex items-baseline gap-2">
          <span className="eyebrow text-[9.5px] leading-none">Year 5</span>
          <span className="text-xl font-semibold leading-none">{money(s.eq[59])}</span>
        </div>
      </div>
      <svg viewBox="0 0 520 200" width="100%" height="200" preserveAspectRatio="none" className="block mt-3" role="img" aria-label={`Equity growing to ${money(s.eq[59])} by year 5`}>
        <line x1="0" y1="200" x2="520" y2="200" stroke="rgba(22,50,58,.18)" />
        <line x1="0" y1="133" x2="520" y2="133" stroke="rgba(22,50,58,.07)" />
        <line x1="0" y1="66" x2="520" y2="66" stroke="rgba(22,50,58,.07)" />
        <path d={path(s.eq, 520, 200, eqMax, true)} fill="rgba(31,70,80,.10)" />
        <path d={path(s.eq, 520, 200, eqMax)} fill="none" stroke="#1f4650" strokeWidth="2.5" />
      </svg>
      <YearAxis labels={['Y1', 'Y2', 'Y3', 'Y4', 'Y5']} />
    </Card>
  );
}
