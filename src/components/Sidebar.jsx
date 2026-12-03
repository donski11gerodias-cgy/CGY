const NAV = [
  { group: 'Overview', items: ['Dashboard', 'Projections', 'Assumptions'] },
  { group: 'Operations', items: ['Borrowers', 'Loans', 'Collections', 'Arrears & PAR'] },
  { group: 'Capital', items: ['Partners & equity', 'Funding line', 'Compassionate fund'] },
];

export default function Sidebar({ active = 'Dashboard' }) {
  return (
    <aside className="flex flex-col bg-deep">
      <div className="border-b border-white/10">
        <img src="/logo.png" alt="CGY Trust Innove Microfinance" className="block w-[232px] h-[232px] object-cover" />
      </div>
      <nav className="flex flex-col pt-4 pb-2" aria-label="Main">
        {NAV.map((g, gi) => (
          <div key={g.group}>
            <div className={`font-mono font-semibold text-[9.5px] leading-none tracking-[.12em] text-white/60 px-5 pb-2.5 uppercase ${gi === 0 ? 'pt-2' : 'pt-5'}`}>
              {g.group}
            </div>
            {g.items.map((item) =>
              item === active ? (
                <a key={item} href="#" aria-current="page" className="flex items-center gap-2.5 py-[9px] px-5 bg-white/[.09] border-l-[3px] border-accent text-white text-[13px] font-semibold leading-none">
                  <span className="w-1.5 h-1.5 rounded-sm bg-accent" />{item}
                </a>
              ) : (
                <a key={item} href="#" className="flex items-center gap-2.5 py-[9px] pr-5 pl-[23px] text-white/70 hover:text-white text-[13px] leading-none">
                  <span className="w-1.5 h-1.5 rounded-sm bg-white/25" />{item}
                </a>
              ),
            )}
          </div>
        ))}
      </nav>
      <div className="mt-auto px-5 py-4 border-t border-white/10">
        <div className="font-mono font-semibold text-[9.5px] leading-normal tracking-[.08em] text-white/60">DIVIDEND LOCK</div>
        <div className="text-white font-semibold text-xs mt-1">₱0 until 6 Dec 2028</div>
        <div className="h-1 rounded-sm bg-white/15 mt-2"><div className="w-1/4 h-1 rounded-sm bg-accent" /></div>
        <div className="text-white/60 text-[10px] leading-snug mt-1.5">Year 1 of 3 · all profit reinvested</div>
      </div>
    </aside>
  );
}
