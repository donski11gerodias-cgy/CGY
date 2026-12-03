import { Card, SectionRule } from './ui.jsx';

const Delta = ({ strong, children }) => (
  <span className={`font-mono font-semibold text-[11px] leading-none ${strong}`}>{children}</span>
);

export default function Kpis() {
  const small = [
    ['Loans released', '₱3,855,000'],
    ['Interest collected', '₱382,795'],
    ['Collection rate', '97.4%'],
    ['PAR > 7 days', '1.8%', '4 loans'],
    ['Compassionate fund', '₱38,550'],
  ];
  return (
    <section aria-labelledby="actuals">
      <SectionRule><span id="actuals">ACTUALS — 9 MONTHS SINCE 6 DEC 2025</span></SectionRule>
      <div className="grid grid-cols-4 gap-3.5">
        <Card className="px-[18px] py-4">
          <div className="eyebrow text-[10px] leading-none">Active portfolio</div>
          <div className="text-[27px] font-semibold leading-[1.15] tracking-tight mt-2">₱1,164,275</div>
          <div className="flex items-center gap-1.5 mt-2">
            <Delta strong="text-[#2f7a71]">▲ 8.4%</Delta>
            <span className="text-[11px] text-ink/60">vs last month</span>
          </div>
        </Card>
        <Card className="px-[18px] py-4">
          <div className="eyebrow text-[10px] leading-none">Net income</div>
          <div className="text-[27px] font-semibold leading-[1.15] tracking-tight mt-2">₱569,546</div>
          <div className="flex items-center gap-1.5 mt-2">
            <Delta strong="text-[#2f7a71]">ROE 56%</Delta>
            <span className="text-[11px] text-ink/60">9-month, unannualised</span>
          </div>
        </Card>
        <Card className="px-[18px] py-4">
          <div className="eyebrow text-[10px] leading-none">Total equity</div>
          <div className="text-[27px] font-semibold leading-[1.15] tracking-tight mt-2">₱1,579,546</div>
          <div className="mt-2 text-[11px] text-ink/60">₱1,010,000 paid-in + retained</div>
        </Card>
        <div className="bg-deep border border-deep rounded-lg px-[18px] py-4">
          <div className="font-mono font-semibold text-[10px] leading-none tracking-[.08em] text-white/60">ACTIVE CLIENTS</div>
          <div className="text-[27px] font-semibold leading-[1.15] tracking-tight text-white mt-2">168</div>
          <div className="flex items-center gap-1.5 mt-2">
            <Delta strong="text-accent">11 new</Delta>
            <span className="text-[11px] text-white/60">this week · target 10</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-3.5 mt-3.5">
        {small.map(([label, value, note]) => (
          <Card key={label} className="px-4 py-[13px]">
            <div className="eyebrow text-[9.5px] leading-none">{label}</div>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="text-lg font-semibold leading-tight">{value}</span>
              {note && <span className="font-mono font-medium text-[10.5px] leading-none text-[#b3600c]">{note}</span>}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
