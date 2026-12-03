export function Card({ className = '', children }) {
  return <div className={`bg-white border border-ink/10 rounded-lg ${className}`}>{children}</div>;
}

export function CardTitle({ title, sub }) {
  return (
    <div>
      <h2 className="text-[13.5px] font-semibold leading-tight">{title}</h2>
      {sub && <p className="text-[11.5px] leading-snug text-ink/60 mt-[3px]">{sub}</p>}
    </div>
  );
}

export function SectionRule({ children }) {
  return (
    <div className="flex items-baseline gap-2.5 mb-2.5">
      <div className="eyebrow text-[10px] leading-none tracking-[.1em]">{children}</div>
      <div className="h-px flex-1 bg-ink/10" />
    </div>
  );
}

export function YearAxis({ labels, mono = 'text-ink/50', between }) {
  return (
    <div className={`mt-2 font-mono font-medium text-[10px] leading-none ${mono} ${between ? 'flex justify-between' : 'grid grid-cols-5 text-center'}`}>
      {labels.map((l) => <span key={l}>{l}</span>)}
    </div>
  );
}
