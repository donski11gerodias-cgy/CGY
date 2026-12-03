export const SCENARIOS = {
  conservative: { L: 2.28, label: 'Conservative', peak: 0.21, peakM: 'month 11', peakN: 11, repaid: 'M18', repaidN: 18, k: 0.11, m0: 30 },
  base: { L: 11.62, label: 'Base (plan)', peak: 0.837, peakM: 'month 15', peakN: 15, repaid: 'M24', repaidN: 24, k: 0.13, m0: 33 },
  aggressive: { L: 34.6, label: 'Aggressive', peak: 1.3, peakM: 'month 18', peakN: 18, repaid: 'M30', repaidN: 30, k: 0.145, m0: 34 },
};

export function series(key) {
  const c = SCENARIOS[key] || SCENARIOS.base;
  const port = [], rev = [], net = [], eq = [], fund = [], ghost = [];
  let cum = 0;
  for (let m = 1; m <= 60; m++) {
    const p = c.L / (1 + Math.exp(-c.k * (m - c.m0)));
    const r = p * 0.13;
    const n = r * (0.56 + 0.24 * Math.min(1, m / 40));
    cum += n;
    let f = 0;
    if (m <= c.peakN) f = c.peak * Math.pow(m / c.peakN, 1.5);
    else if (m <= c.repaidN) f = c.peak * (1 - (m - c.peakN) / (c.repaidN - c.peakN));
    port.push(p); rev.push(r); net.push(n); eq.push(1.01 + cum); fund.push(f);
    ghost.push(2.28 / (1 + Math.exp(-0.11 * (m - 30))));
  }
  return { port, rev, net, eq, fund, ghost, c };
}

export function path(vals, w, h, max, close) {
  const n = vals.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * w;
    const y = h - Math.min(1, vals[i] / max) * h;
    d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  if (close) d += ` L${w} ${h} L0 ${h} Z`;
  return d;
}

export function money(v) {
  if (v >= 1) return '₱' + (v < 10 ? v.toFixed(2) : v.toFixed(1)) + 'M';
  if (v <= 0.0005) return '—';
  return '₱' + Math.round(v * 1000).toLocaleString('en-US') + 'K';
}

const sumYear = (a, y) => a.slice(y * 12, y * 12 + 12).reduce((p, q) => p + q, 0);

export function derive(key) {
  const s = series(key);
  const years = [];
  for (let y = 0; y < 5; y++) {
    const rev = sumYear(s.rev, y), net = sumYear(s.net, y), disb = rev / 0.185;
    const i = y * 12 + 11;
    years.push({
      label: 'Year ' + (y + 1),
      disbursed: money(disb), revenue: money(rev), opex: money(disb * 0.035),
      loss: money(s.port[i] * 0.02), net: money(net), portfolio: money(s.port[i]),
      funding: money(s.fund[i]), equity: money(s.eq[i]),
      clients: Math.round((s.port[i] * 1e6) / 4860).toLocaleString('en-US'),
    });
  }
  const revMax = Math.max(...s.rev.slice(48)) * 12 * 1.12;
  const bw = 520 / 5;
  const bars = [0, 1, 2, 3, 4].map((y) => {
    const rh = Math.min(1, sumYear(s.rev, y) / revMax) * 200;
    const nh = Math.min(1, sumYear(s.net, y) / revMax) * 200;
    return { w: 30, rx: y * bw + bw / 2 - 33, ry: 200 - rh, rh, nx: y * bw + bw / 2 + 3, ny: 200 - nh, nh };
  });
  return { s, years, bars, max: s.c.L * 1.06, eqMax: s.eq[59] * 1.06 };
}
