(function () {
  const { R, lvl, esc, fmt } = ETO;
  const n = (x, d) => fmt(x, d == null ? 3 : d);
  ETO.page({
    title: 'Calibration & Loop Check', icon: '✅', accent: '#16a34a',
    subtitle: 'Printable calibration certificates with as-found / as-left errors, switch set-point tests and loop-check sheets.',
    refs: ['IEC 61298', 'ISO/IEC 17025 (calibration practice)'],
    calcs: [
      {
        fig: () => { const D = ETO.D; const AF = [4.02, 8.05, 12.09, 16.11, 20.14], AL = [4.00, 8.01, 12.00, 16.01, 20.00], E = (m, i) => (m - (4 + 4 * i)) / 16 * 100;
const X = i => 500 + i * 75, Y = e => 160 - e * 100;
const pts = (A, c, o) => A.map((m, i) => `<circle cx="${X(i)}" cy="${Y(E(m, i))}" r="6" fill="${c}" opacity="${o}"/>`).join('');
const line = (A, c, o) => `<polyline points="${A.map((m, i) => X(i) + ',' + Y(E(m, i))).join(' ')}" fill="none" stroke="${c}" stroke-width="2" opacity="${o}"/>`;
return ETO.fig({ id: 'ccl', title: '5-point transmitter calibration – set-up and as-found / as-left errors (calculator defaults)', w: 860, h: 320, minw: 680,
  svg: D.box(20, 60, 100, 50, 'Hand pump', 'pressure source', 'pump') + D.hs('pl', `<polyline points="120,85 240,85" fill="none" stroke="#d97706" stroke-width="5"/><polyline points="190,85 190,66" fill="none" stroke="#d97706" stroke-width="5"/>`) + D.dot(190, 85) +
    D.hs('gauge', `<circle class="sym" cx="190" cy="46" r="20"/><line x1="190" y1="46" x2="202" y2="34" stroke="var(--ink)" stroke-width="2"/>`) + D.t(216, 40, 'reference', 'bs', 'start') +
    D.box(240, 60, 110, 50, 'PT-1201', '0–16 bar', 'tx') +
    D.box(20, 150, 100, 50, 'Loop supply', '24 V DC', 'sup') + D.w('120,165 270,165 270,110') + D.w('310,110 310,240 228,240') + D.hs('ma', `<circle class="sym" cx="210" cy="240" r="18"/>`) + D.t(210, 245, 'mA', 'bl') + D.w('192,240 150,240 150,185 120,185') +
    D.t(262, 130, '+', 'bs', 'end') + D.t(318, 130, '−', 'bs', 'start') + D.t(210, 274, 'reference mA meter in series', 'bs') +
    D.hs('tol', `<rect x="480" y="110" width="340" height="100" fill="#16a34a" opacity=".12"/>`) + `<polyline class="ax" points="480,50 480,270"/><line x1="480" y1="160" x2="820" y2="160" stroke="var(--ink-2)" stroke-width="1.4"/>` +
    [1, .5, 0, -.5, -1].map(e => D.t(474, Y(e) + 4, (e > 0 ? '+' : '') + e, 'bs', 'end')).join('') + [0, 25, 50, 75, 100].map((p, i) => D.t(X(i), 290, p + ' %', 'bs')).join('') +
    D.t(486, 44, 'error, % of span (tolerance ± 0.5 %)', 'bs', 'start') + D.t(820, 306, 'input, % of span', 'bs', 'end') +
    `<g data-v="af">` + D.hs('af', line(AF, '#dc2626', 1) + pts(AF, '#dc2626', 1)) + D.t(30, 306, 'As-found: max ' + E(20.14, 4).toFixed(2) + ' % – outside ± 0.5 % from 50 % up → FAIL, adjust', 'warn', 'start') + `</g>` +
    `<g data-v="al">` + line(AF, '#dc2626', .3) + pts(AF, '#dc2626', .3) + D.hs('al', line(AL, '#16a34a', 1) + pts(AL, '#16a34a', 1)) + D.t(30, 306, 'As-left: max ' + E(8.01, 1).toFixed(2) + ' % → PASS', 'lb', 'start') + `</g>`,
  steps: [
    { t: 'As-found', d: 'Apply 0, 25, 50, 75 and 100 % of the range with the pump against the reference gauge and read the mA before touching anything. With the default readings the error grows with the input – a span error – and is outside ± 0.5 % from 50 % upwards.', show: ['af'] },
    { t: 'Adjust, then as-left', d: 'Trim zero and span, then repeat all five points. The as-left errors are within tolerance. Both sets go on the record: an as-found failure may need past readings to be assessed.', show: ['al'] }],
  keys: {
    pump: ['Pressure source', 'Hand pump or calibrator pressure module.'],
    pl: ['Pressure line', 'Tee to the reference gauge and the transmitter.'],
    gauge: ['Reference gauge', 'Calibrated reference with a valid certificate, better accuracy than the transmitter tolerance.'],
    tx: ['Transmitter under test', 'Default PT-1201, 0–16 bar → 4–20 mA.'],
    sup: ['Loop supply', '24 V DC (often the calibrator itself).'],
    ma: ['Reference mA meter', 'In series with the loop: expected 4, 8, 12, 16, 20 mA.'],
    tol: ['Tolerance band', '± 0.5 % of span = ± 0.08 mA.'],
    af: ['As-found errors', '0.13, 0.31, 0.56, 0.69, 0.88 % of span.'],
    al: ['As-left errors', '0.00, 0.06, 0.00, 0.06, 0.00 % of span.'] } }); },
        id: 'cal5', icon: '✅', title: 'Transmitter calibration record (5-point)', report: true,
        desc: `Apply the input at each point, record the output as-found (before adjustment) and as-left (after). Error is in % of span; compared with the tolerance. 🎚️ Practise it with pump and calibrator: ${ETO.ui.pageLink('loopsim.html', '4–20 mA Loop Simulator')}.`,
        formula: 'Expected = 4 + 16 × (input − LRV)/(URV − LRV) mA     error % span = (measured − expected)/16 × 100',
        inputs: [{ k: 'tag', t: 'text', l: 'Instrument tag', v: 'PT-1201' }, { k: 'desc', t: 'text', l: 'Description', v: 'Fire main pressure transmitter' }, { k: 'mk', t: 'text', l: 'Maker / model / serial', v: '' }, { k: 'date', t: 'date', l: 'Date', v: '' }, { k: 'lrv', l: 'LRV', v: 0 }, { k: 'urv', l: 'URV', v: 16 }, { k: 'u', t: 'text', l: 'Unit', v: 'bar' }, { k: 'tol', l: 'Tolerance', u: '± % span', v: 0.5, min: 0.001 }, { k: 'ref', t: 'text', l: 'Reference instrument & certificate', v: '' },
          { k: 'tbl', t: 'table', l: 'Readings', v: [{ p: 0, af: 4.02, al: 4.00 }, { p: 25, af: 8.05, al: 8.01 }, { p: 50, af: 12.09, al: 12.00 }, { p: 75, af: 16.11, al: 16.01 }, { p: 100, af: 20.14, al: 20.00 }], cols: [{ k: 'p', l: 'Point % of span', t: 'num', d: 0, w: 80 }, { k: 'af', l: 'As-found mA', t: 'num', d: 4 }, { k: 'al', l: 'As-left mA', t: 'num', d: 4 }] }],
        run: v => {
          const span = v.urv - v.lrv; if (span === 0) throw new Error('URV must differ from LRV');
          const rows = v.tbl.map(r => { const inp = v.lrv + r.p / 100 * span, exp = 4 + 0.16 * r.p, ef = (r.af - exp) / 16 * 100, el = (r.al - exp) / 16 * 100; return { p: r.p, inp, exp, af: r.af, al: r.al, ef, el }; });
          const mf = Math.max(...rows.map(r => Math.abs(r.ef))), ml = Math.max(...rows.map(r => Math.abs(r.el))), sf = mf <= v.tol ? 'ok' : 'bad', sl = ml <= v.tol ? 'ok' : 'bad';
          let h = ETO.reportHead('Instrument Calibration Record', [['Tag', v.tag], ['Description', v.desc], ['Maker / model / serial', v.mk], ['Range', `${v.lrv} … ${v.urv} ${v.u} → 4 … 20 mA`], ['Tolerance', '± ' + v.tol + ' % of span'], ['Reference', v.ref], ['Date', v.date]]);
          h += `<table class="rt"><thead><tr><th>Point</th><th>Input (${esc(v.u)})</th><th>Expected mA</th><th>As-found mA</th><th>Error %</th><th>As-left mA</th><th>Error %</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.p} %</td><td>${n(r.inp)}</td><td>${n(r.exp)}</td><td>${r.af}</td><td class="${Math.abs(r.ef) <= v.tol ? '' : 's-bad'}" style="${Math.abs(r.ef) > v.tol ? 'color:var(--bad);font-weight:700' : ''}">${n(r.ef)}</td><td>${r.al}</td><td style="${Math.abs(r.el) > v.tol ? 'color:var(--bad);font-weight:700' : ''}">${n(r.el)}</td></tr>`).join('')}</tbody></table>`;
          h += `<p><b>As-found:</b> ${sf === 'ok' ? 'PASS' : 'FAIL'} (max ${n(mf)} %) &nbsp; · &nbsp; <b>As-left:</b> ${sl === 'ok' ? 'PASS' : 'FAIL'} (max ${n(ml)} %)</p><div class="sign"><div>Calibrated by</div><div>Checked by</div></div>`;
          return { head: '<span></span>', results: [R('As-found max error', mf, '% span', 3, sf, true), R('As-left max error', ml, '% span', 3, sl, true)], verdict: { s: sl === 'bad' ? 'bad' : sf === 'bad' ? 'warn' : 'ok', t: sl === 'bad' ? 'As-left out of tolerance – do not return to service.' : sf === 'bad' ? 'As-found was out of tolerance – instrument adjusted; consider shortening the calibration interval and assessing past readings.' : 'Within tolerance as found and as left.' }, html: h };
        }
      },
      {
        id: 'switch', icon: '🔘', title: 'Pressure / temperature / level switch test', report: true, desc: 'Set-point (trip) and reset test with deadband.',
        formula: 'error = trip − setpoint     deadband = |trip − reset|',
        inputs: [{ k: 'tag', t: 'text', l: 'Switch tag', v: 'PSL-0105 LO pressure low' }, { k: 'date', t: 'date', l: 'Date', v: '' }, { k: 'dir', l: 'Action', opts: [['fall', 'Trips on FALLING value (low switch)'], ['rise', 'Trips on RISING value (high switch)']], v: 'fall' }, { k: 'sp', l: 'Required set-point', v: 2.5 }, { k: 'tol', l: 'Tolerance', u: '±', v: 0.1, min: 0 }, { k: 'u', t: 'text', l: 'Unit', v: 'bar' }, { k: 'trip', l: 'Measured trip value', v: 2.45 }, { k: 'rst', l: 'Measured reset value', v: 2.8 }, { k: 'dbm', l: 'Maximum deadband allowed', v: 0.5, min: 0 }],
        run: v => {
          const e = v.trip - v.sp, db = Math.abs(v.rst - v.trip), ok1 = Math.abs(e) <= v.tol, okd = (v.dir === 'fall' ? v.rst > v.trip : v.rst < v.trip), ok2 = db <= v.dbm, s = ok1 && okd && ok2 ? 'ok' : 'bad';
          const h = ETO.reportHead('Switch Test Record', [['Tag', v.tag], ['Date', v.date], ['Set-point', `${v.sp} ${v.u} ${v.dir === 'fall' ? 'falling' : 'rising'} ± ${v.tol}`], ['Trip / reset measured', `${v.trip} / ${v.rst} ${v.u}`]]) + '<div class="sign"><div>Tested by</div><div>Witness</div></div>';
          return { head: '<span></span>', results: [R('Set-point error', e, v.u, 3, ok1 ? 'ok' : 'bad', true), R('Deadband', db, v.u, 3, ok2 ? 'ok' : 'warn'), R('Reset on correct side', okd ? 'YES' : 'NO', '', 0, okd ? 'ok' : 'bad')], verdict: { s, t: s === 'ok' ? 'Switch within tolerance.' : !okd ? 'Reset is on the wrong side of the trip point – check switch action / wiring (NO vs NC).' : 'Adjust set-point / deadband and retest.' }, html: h };
        }
      },
      {
        id: 'loopchk', icon: '🔗', title: 'Loop check sheet (field → control system)', report: true, desc: 'Inject at the field device and confirm the indication in the control system / alarm panel.',
        formula: 'deviation = displayed − expected (in % of span)',
        inputs: [{ k: 'tag', t: 'text', l: 'Loop tag', v: 'LT-3302 Ballast tank 3P level' }, { k: 'date', t: 'date', l: 'Date', v: '' }, { k: 'lrv', l: 'LRV', v: 0 }, { k: 'urv', l: 'URV', v: 8 }, { k: 'u', t: 'text', l: 'Unit', v: 'm' }, { k: 'tol', l: 'Tolerance', u: '± % span', v: 1, min: 0 },
          { k: 'tbl', t: 'table', l: 'Points (injected mA → displayed value)', v: [{ ma: 4, d: 0.02 }, { ma: 12, d: 4.01 }, { ma: 20, d: 7.98 }], cols: [{ k: 'ma', l: 'Injected mA', t: 'num', d: 12 }, { k: 'd', l: 'Displayed', t: 'num', d: 0 }] },
          { k: 'alm', t: 'area', l: 'Alarms / trips checked (one per line)', v: 'LAL 0.5 m – OK\nLAH 7.5 m – OK', rows: 2 }],
        run: v => {
          const sp = v.urv - v.lrv; if (sp === 0) throw new Error('URV must differ from LRV');
          const rows = v.tbl.map(r => { const exp = v.lrv + (r.ma - 4) / 16 * sp, dev = (r.d - exp) / sp * 100; return { ...r, exp, dev, ok: Math.abs(dev) <= v.tol }; }), ok = rows.every(r => r.ok);
          const h = ETO.reportHead('Loop Check Sheet', [['Loop', v.tag], ['Range', `${v.lrv} … ${v.urv} ${v.u}`], ['Date', v.date]]) + `<table class="rt"><thead><tr><th>Injected mA</th><th>Expected</th><th>Displayed</th><th>Deviation % span</th><th>Result</th></tr></thead><tbody>${rows.map(r => `<tr class="${r.ok ? 's-ok' : 's-bad'}"><td>${r.ma}</td><td>${n(r.exp)}</td><td>${r.d}</td><td>${n(r.dev, 2)}</td><td>${r.ok ? '✅' : '⛔'}</td></tr>`).join('')}</tbody></table><h3>Alarms / trips</h3><p style="white-space:pre-wrap">${esc(v.alm)}</p><div class="sign"><div>Field</div><div>Control room</div></div>`;
          return { head: '<span></span>', verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'Loop correct end-to-end.' : 'Deviation – check scaling (LRV/URV) in the control system, wiring and isolator.' }, html: h };
        }
      }
    ]
  });
})();
