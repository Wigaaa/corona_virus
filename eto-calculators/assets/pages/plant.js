(function () {
  const { R, lvl, S3, esc, std, STD_BREAKERS } = ETO;
  const CAT = [[1, '1 – Vital (safety / blackout recovery)'], [2, '2 – Essential (operation)'], [3, '3 – Non-essential (preferential trip)']];
  ETO.page({
    title: 'Power Plant & Load Balance', icon: '🏭', accent: '#be123c',
    subtitle: 'Jack-up specialist: vessel electrical load balance, PMS thresholds, critical-load analysis, blackout recovery, emergency generator load and fuel, and shore power.',
    refs: ['IEC 60092-301', 'SOLAS II-1 Part D', 'IACS UR E', 'Class – PMS / blackout', 'IEC/IEEE 80005-3'],
    calcs: [
      {
        id: 'balance', icon: '🧮', title: 'Complete vessel load balance', desc: 'Consumers × operating mode → total demand per mode, DGs needed and N+1 check.',
        formula: 'P_mode = Σ Qty × kW × (use % in mode)     DGs = ⌈P / (P_DG × max loading)⌉',
        inputs: [
          { k: 'dg', l: 'DG rating', u: 'kW', v: 1600, min: 1 }, { k: 'inst', l: 'DGs installed', v: 4, min: 1, step: 1 }, { k: 'max', l: 'Max loading per running DG', u: '%', v: 85, min: 10, max: 100 }, { k: 'pf', l: 'Average PF', v: 0.85, min: 0.3, max: 1, step: 0.01 }, { k: 'dv', l: 'Diversity / demand factor', v: 0.9, min: 0.1, max: 1, step: 0.01 },
          { k: 'tbl', t: 'table', l: 'Consumers (use % in each mode)', v: [
            { n: 'Jacking system', q: 24, kw: 30, j: 100, e: 0, t: 0, p: 0 }, { n: 'Cranes', q: 2, kw: 150, j: 20, e: 60, t: 0, p: 30 }, { n: 'Thrusters / propulsion', q: 4, kw: 1000, j: 0, e: 0, t: 70, p: 0 },
            { n: 'Hydraulic power units', q: 4, kw: 55, j: 50, e: 60, t: 30, p: 30 }, { n: 'Ballast / bilge pumps', q: 4, kw: 45, j: 50, e: 40, t: 20, p: 20 }, { n: 'Fire & seawater pumps', q: 3, kw: 90, j: 30, e: 30, t: 30, p: 30 }, { n: 'Air compressors', q: 3, kw: 45, j: 60, e: 60, t: 60, p: 60 },
            { n: 'HVAC / accommodation', q: 1, kw: 350, j: 100, e: 100, t: 100, p: 100 }, { n: 'Galley / laundry', q: 1, kw: 80, j: 70, e: 70, t: 70, p: 70 }, { n: 'Lighting', q: 1, kw: 150, j: 80, e: 80, t: 80, p: 80 }, { n: 'Nav / comms / control', q: 1, kw: 60, j: 100, e: 100, t: 100, p: 100 }, { n: 'Workshop / welding', q: 1, kw: 80, j: 20, e: 40, t: 5, p: 30 }],
            cols: [{ k: 'n', l: 'Consumer', t: 'text', d: 'Consumer', w: 150 }, { k: 'q', l: 'Qty', t: 'num', d: 1, w: 50 }, { k: 'kw', l: 'kW each', t: 'num', d: 0, w: 70 }, { k: 'j', l: 'Jacking %', t: 'num', d: 0, w: 70 }, { k: 'e', l: 'Elevated %', t: 'num', d: 0, w: 70 }, { k: 't', l: 'Transit %', t: 'num', d: 0, w: 70 }, { k: 'p', l: 'Port %', t: 'num', d: 0, w: 70 }] }
        ],
        run: v => {
          const modes = [['Jacking', 'j'], ['Elevated / working', 'e'], ['Transit / tow', 't'], ['Port / standby', 'p']];
          const rows = [], states = [];
          let worst = 'ok'; let big = 0;
          modes.forEach(([n, k]) => {
            const p = v.tbl.reduce((a, r) => a + r.q * r.kw * r[k] / 100, 0) * v.dv, s = p / v.pf, need = Math.max(1, Math.ceil(p / (v.dg * v.max / 100) - 1e-9)), ld = p / (need * v.dg) * 100, sb = v.inst - need;
            const st = sb >= 1 ? 'ok' : sb === 0 ? 'warn' : 'bad'; if (st === 'bad') worst = 'bad'; else if (st === 'warn' && worst === 'ok') worst = 'warn';
            rows.push([n, p, s, need, ld, Math.max(sb, 0), sb >= 1 ? '✅ N+1' : sb === 0 ? '⚠️ no standby' : '⛔ short']); states.push(st); big = Math.max(big, p);
          });
          return { results: [R('Peak mode demand', big, 'kW', 0, null, true), R('Installed capacity', v.inst * v.dg, 'kW', 0), R('Installed − 1 DG', (v.inst - 1) * v.dg, 'kW', 0, big <= (v.inst - 1) * v.dg ? 'ok' : 'warn')],
            tables: [{ title: 'Load balance by mode', head: ['Mode', 'Demand kW', 'kVA', 'DGs running', 'Loading %', 'Standby DGs', 'Status'], rows, states }], verdict: { s: worst, t: worst === 'ok' ? 'All modes satisfy N+1 with the loading limit.' : worst === 'warn' ? 'Some modes run with no standby DG – verify operating philosophy / class single-failure requirement.' : 'Installed generation is insufficient in at least one mode.' }, notes: ['Edit the consumer list with your vessel\'s load balance document values.'] };
        }
      },
      {
        id: 'pms', icon: '🧠', title: 'PMS load-dependent start / stop', desc: 'Where is the plant relative to PMS thresholds and what will the PMS do?',
        formula: 'Start if load% > start-level   Stop if load after stop (÷ n−1) < stop-level   Heavy consumer permit if (P + P_hc) / (n·P_DG) ≤ limit',
        inputs: [{ k: 'dg', l: 'DG rating', u: 'kW', v: 1600, min: 1 }, { k: 'n', l: 'DGs online', v: 3, min: 1, step: 1 }, { k: 'inst', l: 'DGs installed', v: 4, min: 1, step: 1 }, { k: 'p', l: 'Plant load', u: 'kW', v: 3300, min: 0 }, { k: 'st', l: 'Start standby above', u: '%', v: 80, min: 10, max: 100 }, { k: 'sp', l: 'Stop a DG if remaining load below', u: '%', v: 65, min: 10, max: 100 }, { k: 'pt', l: 'Preferential trip level', u: '%', v: 95, min: 50, max: 120 }, { k: 'hc', l: 'Heavy consumer to start', u: 'kW', v: 400, min: 0 }, { k: 'hl', l: 'Heavy-consumer permit limit', u: '%', v: 85, min: 10, max: 100 }],
        run: v => {
          const cap = v.n * v.dg, ld = v.p / cap * 100, after = v.n > 1 ? v.p / ((v.n - 1) * v.dg) * 100 : Infinity, hc = (v.p + v.hc) / cap * 100;
          const act = ld >= v.pt ? ['bad', 'PREFERENTIAL TRIP – non-essential loads will be shed.'] : ld >= v.st ? (v.n < v.inst ? ['warn', 'START STANDBY DG (loading above start level).'] : ['bad', 'No standby DG available – start level exceeded.']) : after <= v.sp && v.n > 1 ? ['ok', 'Plant could stop one DG (load-dependent stop).'] : ['ok', 'No PMS action – loading in normal band.'];
          return { results: [R('Plant loading', ld, '%', 1, lvl(ld, v.st, v.pt), true), R('Loading if one DG stopped', after, '%', 0, after <= v.sp ? 'ok' : 'warn'), R('With heavy consumer', hc, '%', 1, hc <= v.hl ? 'ok' : 'bad'), R('Spare before start level', Math.max(0, v.st / 100 * cap - v.p), 'kW', 0)],
            verdict: { s: act[0], t: act[1] + (hc > v.hl ? ' Heavy-consumer start would be BLOCKED until another DG is online.' : ' Heavy consumer permitted.') } };
        }
      },
      {
        id: 'crit', icon: '🎯', title: 'Critical-load analysis', desc: 'Which categories can be supplied if generation is reduced (single DG, failed DG, emergency)?',
        formula: 'Supply capacity = n × P_DG × limit    categories added in order Vital → Essential → Non-essential',
        inputs: [{ k: 'cap', l: 'Available generation', u: 'kW', v: 3200, min: 0, hint: 'e.g. 2 DGs after losing 2 of 4' }, { k: 'max', l: 'Max loading', u: '%', v: 90, min: 10, max: 100 },
          { k: 'tbl', t: 'table', l: 'Consumers', v: [{ n: 'Steering / jacking control', kw: 40, c: 1 }, { n: 'Fire pumps', kw: 180, c: 1 }, { n: 'Emergency air compressors', kw: 90, c: 1 }, { n: 'Ballast pumps', kw: 180, c: 2 }, { n: 'Jacking motors', kw: 540, c: 2 }, { n: 'Cranes', kw: 300, c: 2 }, { n: 'Accommodation HVAC', kw: 350, c: 3 }, { n: 'Galley / laundry', kw: 80, c: 3 }, { n: 'Workshop', kw: 80, c: 3 }],
            cols: [{ k: 'n', l: 'Consumer', t: 'text', d: 'Load', w: 160 }, { k: 'kw', l: 'kW', t: 'num', d: 0 }, { k: 'c', l: 'Category', t: 'sel', opts: CAT, d: 2 }] }],
        run: v => {
          const lim = v.cap * v.max / 100; let cum = 0; const rows = [], states = [];
          CAT.forEach(([c, name]) => { const s = v.tbl.filter(r => +r.c === c).reduce((a, r) => a + r.kw, 0); cum += s; rows.push([name, s, cum, cum <= lim ? '✅ supplied' : '⛔ exceeds']); states.push(cum <= lim ? 'ok' : 'bad'); });
          const c1 = rows[0][2], c2 = rows[1][2];
          const st = c1 > lim ? 'bad' : c2 > lim ? 'warn' : 'ok';
          return { results: [R('Supply limit', lim, 'kW', 0), R('Vital load', c1, 'kW', 0, c1 <= lim ? 'ok' : 'bad', true), R('Vital + Essential', c2, 'kW', 0, c2 <= lim ? 'ok' : 'warn'), R('Total demand', cum, 'kW', 0), R('To be shed (preferential trip)', Math.max(0, cum - lim), 'kW', 0, cum > lim ? 'warn' : 'ok')],
            tables: [{ title: 'Cumulative', head: ['Category', 'kW', 'Cumulative kW', 'Result'], rows, states }], verdict: { s: st, t: st === 'ok' ? 'Vital and essential loads can be supplied with this generation.' : st === 'warn' ? 'Essential operations would need to be reduced – shed loads / stop jacking.' : 'Even vital loads cannot be supplied.' } };
        }
      },
      {
        id: 'bo', icon: '🌑', title: 'Blackout recovery sequence', desc: 'Re-energise loads in steps from the first generator; check voltage dip and loading at each step.',
        formula: 'S_step = (kW/PF) × start multiple    dip = S_step / (S_step + n·S_DG/X″d)    loading = ΣkW / (n·P_DG)',
        inputs: [{ k: 'dg', l: 'DG rating', u: 'kW', v: 1600, min: 1 }, { k: 'n', l: 'DGs available at recovery', v: 1, min: 1, step: 1 }, { k: 'pf', l: 'PF', v: 0.8, min: 0.3, max: 1, step: 0.01 }, { k: 'x', l: 'X″d', v: 0.16, min: 0.05, step: 0.01 }, { k: 'lim', l: 'Max voltage dip', u: '%', v: 15, min: 1, max: 40 },
          { k: 'tbl', t: 'table', l: 'Restart sequence', v: [{ n: 'Essential LV board / lighting', kw: 120, m: 1, d: 0 }, { n: 'Steering & control UPS chargers', kw: 40, m: 1, d: 5 }, { n: 'Lube oil / cooling water pumps', kw: 150, m: 6, d: 10 }, { n: 'Air compressors', kw: 90, m: 6, d: 15 }, { n: 'Fire pump 1', kw: 90, m: 6, d: 20 }, { n: 'Ballast pump', kw: 180, m: 6, d: 25 }, { n: 'HVAC', kw: 350, m: 3, d: 35 }, { n: 'Hydraulic power units', kw: 110, m: 6, d: 45 }],
            cols: [{ k: 'n', l: 'Step', t: 'text', d: 'Load', w: 170 }, { k: 'kw', l: 'Running kW', t: 'num', d: 0 }, { k: 'm', l: 'Start multiple', t: 'num', d: 1, w: 70 }, { k: 'd', l: 'Delay s', t: 'num', d: 5, w: 60 }] }],
        run: v => {
          const sg = v.n * v.dg / v.pf, ssc = sg / v.x, cap = v.n * v.dg; let cum = 0; let bad = 0, warn = 0, maxdip = 0, tt = 0;
          const rows = [], states = [];
          v.tbl.forEach((r, i) => {
            const s = r.kw / v.pf * r.m, dip = s / (s + ssc) * 100; cum += r.kw; tt += r.d; const ld = cum / cap * 100;
            const st = ld > 100 || dip > v.lim ? 'bad' : ld > 90 || dip > v.lim * 0.8 ? 'warn' : 'ok'; if (st === 'bad') bad++; if (st === 'warn') warn++; maxdip = Math.max(maxdip, dip);
            rows.push([i + 1, esc(r.n), r.kw, cum, ld, s, dip, st === 'ok' ? '✅' : st === 'warn' ? '⚠️' : '⛔']); states.push(st);
          });
          return { results: [R('Final loading', cum / cap * 100, '%', 0, lvl(cum / cap * 100, 90, 100), true), R('Worst voltage dip', maxdip, '%', 1, lvl(maxdip, v.lim * 0.8, v.lim)), R('Steps failing', bad, '', 0, bad ? 'bad' : 'ok'), R('Total sequence time', tt, 's', 0)],
            tables: [{ title: 'Sequence', head: ['#', 'Step', 'kW', 'Cumulative kW', 'Loading %', 'Start kVA', 'Dip %', ''], rows, states }], verdict: { s: bad ? 'bad' : warn ? 'warn' : 'ok', t: bad ? 'Sequence fails – add delays, start more DGs first, or soft-start the large motors.' : warn ? 'Sequence marginal on some steps.' : 'Recovery sequence is feasible from the available generation.' } };
        }
      },
      {
        id: 'egen', icon: '🆘', title: 'Emergency generator: load & fuel', desc: `Load of the emergency generator hour by hour, the dip from the largest motor start, and the fuel for the required time. Hours for each service: ${ETO.ui.pageLink('solasel.html', 'SOLAS Electrical Rules')}.`,
        formula: 'P = Σ(kW × demand)    fuel = Σ(kW × demand × h) × SFOC / density    dip = S_start / (S_start + S_gen / X″d)',
        inputs: [{ k: 'gen', l: 'Emergency generator rating', u: 'kW', v: 250, min: 1 }, { k: 'pf', l: 'PF', v: 0.8, min: 0.3, max: 1, step: 0.01 }, { k: 'x', l: 'X″d', v: 0.18, min: 0.05, step: 0.01 }, { k: 'lm', l: 'Largest motor started last', u: 'kW', v: 90, min: 0 }, { k: 'mm', l: 'Start multiple', v: 6, min: 1, step: 0.5 },
          { k: 'hrs', l: 'Required time', u: 'h', v: 18, min: 0.5, hint: 'SOLAS II-1/42 and 43: 36 h passenger, 18 h cargo (check flag and class)' }, { k: 'sf', l: 'SFOC', u: 'g/kWh', v: 230, min: 1, hint: 'Take it from the maker’s curve at the real load. It rises at low load.' }, { k: 'dn', l: 'Fuel density', u: 'kg/L', v: 0.85, min: 0.5, step: 0.01 }, { k: 'tank', l: 'Fuel you can use in the tank', u: 'L', v: 900, min: 0, hint: 'Only the fuel above the suction pipe, with the tank at its lowest allowed level' }, { k: 'res', l: 'Reserve', u: '%', v: 10, min: 0, hint: 'Your own margin, not a rule' },
          { k: 'tbl', t: 'table', l: 'Emergency loads', v: [{ n: 'Emergency lighting', kw: 15, d: 100, h: 0 }, { n: 'Embarkation lighting', kw: 2, d: 100, h: 3 }, { n: 'Navigation & radio', kw: 10, d: 100, h: 0 }, { n: 'Emergency fire pump', kw: 90, d: 100, h: 0 }, { n: 'Steering gear', kw: 25, d: 50, h: 0.5 }, { n: 'Watertight doors', kw: 6, d: 100, h: 0.5 }, { n: 'Air compressor', kw: 30, d: 50, h: 1 }, { n: 'Battery chargers', kw: 12, d: 100, h: 0 }, { n: 'Alarm & fire detection', kw: 3, d: 100, h: 0 }, { n: 'Emergency ventilation', kw: 15, d: 50, h: 0 }], cols: [{ k: 'n', l: 'Load', t: 'text', d: 'Load', w: 170 }, { k: 'kw', l: 'kW', t: 'num', d: 0 }, { k: 'd', l: 'Demand %', t: 'num', d: 100 }, { k: 'h', l: 'Hours (0 = all)', t: 'num', d: 0 }] }],
        run: v => {
          const L = v.tbl.map(r => ({ n: r.n, kw: r.kw, d: r.d, p: r.kw * r.d / 100, h: +r.h > 0 ? +r.h : v.hrs })), end = Math.max(v.hrs, ...L.map(r => r.h)), tot = L.reduce((a, r) => a + r.p, 0), ld = tot / v.gen * 100, st = lvl(ld, 80, 100);
          const sstart = v.lm / v.pf * v.mm, dip = sstart / (sstart + v.gen / v.pf / v.x) * 100, sd = lvl(dip, 15, 20), lit = kwh => kwh * v.sf / 1000 / v.dn, on = (t0) => L.reduce((a, r) => a + (r.h > t0 ? r.p : 0), 0);
          // the load falls each time a service has run its hours
          const ts = [0, ...new Set(L.map(r => r.h).concat(end))].sort((a, b) => a - b), per = ts.slice(1).map((t, i) => ({ a: ts[i], b: t, p: on(ts[i]) })), kwh = per.reduce((a, q) => a + q.p * (q.b - q.a), 0), need = lit(kwh) * (1 + v.res / 100);
          let left = v.tank, run = 0; for (const q of per) { const f = lit(q.p) * (q.b - q.a); if (f > left) { run += left / lit(q.p); left = 0; break; } left -= f; run += q.b - q.a; }
          const last = per[per.length - 1].p; if (left > 0 && last > 0) run += left / lit(last);
          const ft = v.tank < lit(kwh) ? 'bad' : v.tank < need ? 'warn' : 'ok', low = Math.min(...per.map(q => q.p)) / v.gen * 100, w = [st, sd, ft], hh = x => String(+x.toFixed(2)), why = [ld > 80 && 'the load is above 80 %', dip > 15 && 'the largest motor pulls the voltage down too far', ft === 'bad' ? 'the fuel does not last' : ft === 'warn' && 'the fuel lasts, but without your reserve'].filter(Boolean).join(', ');
          return { results: [R('Emergency load at the start', tot, 'kW', 0, null, true), R('Generator loading', ld, '%', 0, st), R('Fuel needed with reserve', need, 'L', 0, ft, true), R('Tank lasts', run, 'h', 1, ft), R('Energy', kwh, 'kWh', 0), R('Fuel use at the start', lit(tot), 'L/h', 1), R('Rating for 80 % loading', tot / 0.8, 'kW', 0), R('Largest-motor start dip', dip, '%', 1, sd)],
            tables: [{ title: 'Load over the time', head: ['From h', 'To h', 'kW', 'Loading %', 'Fuel L'], rows: per.map(q => [hh(q.a), hh(q.b), q.p, q.p / v.gen * 100, lit(q.p) * (q.b - q.a)]) }, { title: 'Loads', head: ['Load', 'kW', 'Demand %', 'Demand kW', 'Hours', 'kWh'], rows: L.map(r => [esc(r.n), r.kw, r.d, r.p, hh(r.h), r.p * r.h]) }],
            verdict: { s: w.includes('bad') ? 'bad' : w.includes('warn') ? 'warn' : 'ok', t: why ? 'Check: ' + why + '.' : 'The generator and its fuel are enough for these loads.' },
            notes: ['The load list is an example. Use the approved emergency load list of the ship.', low < 30 ? `Lowest loading ${low.toFixed(0)} %. Long running below about 30 % leaves unburnt fuel and carbon in a diesel engine.` : '', 'The rule time counts from a full emergency. Fill the tank again after each test run.'].filter(Boolean) };
        }
      },
      {
        id: 'shore', icon: '🔌', title: 'Shore power compatibility & sizing', desc: 'Check the shore supply against the vessel system and size the connection.',
        formula: 'I = P / (√3 · V · PF)     breaker ≥ I     cables in parallel = ⌈I / cable rating⌉',
        inputs: [{ k: 'sv', l: 'Shore voltage', u: 'V', v: 400, min: 1 }, { k: 'sf', l: 'Shore frequency', opts: [[50, '50 Hz'], [60, '60 Hz']], v: 50 }, { k: 'sk', l: 'Shore supply available', u: 'kVA', v: 630, min: 1 }, { k: 'se', l: 'Shore earthing system', opts: [['tn', 'TN (neutral earthed)'], ['it', 'IT (insulated)']], v: 'tn' }, { k: 'vv', l: 'Vessel voltage', u: 'V', v: 440, min: 1 }, { k: 'vf', l: 'Vessel frequency', opts: [[50, '50 Hz'], [60, '60 Hz']], v: 60 }, { k: 've', l: 'Vessel earthing system', opts: [['it', 'IT (insulated)'], ['tn', 'TN']], v: 'it' }, { k: 'kw', l: 'Vessel load on shore power', u: 'kW', v: 350, min: 0 }, { k: 'pf', l: 'Power factor', v: 0.85, min: 0.3, max: 1, step: 0.01 }, { k: 'cr', l: 'Rating of one shore cable', u: 'A', v: 250, min: 1 }],
        run: v => {
          const s = v.kw / v.pf, i = s * 1000 / (S3 * v.vv), dv = (v.sv - v.vv) / v.vv * 100, fOk = +v.sf === +v.vf, vOk = Math.abs(dv) <= 6, kOk = s <= v.sk, eOk = v.se === v.ve, nc = Math.ceil(i / v.cr);
          const issues = [!fOk && `Frequency mismatch ${v.sf} Hz shore vs ${v.vf} Hz vessel – motors run ${v.sf < v.vf ? 'slower' : 'faster'} by ${Math.abs(v.sf / v.vf - 1) * 100 | 0} % and transformers/ballasts may overheat; a frequency converter is required.`, !vOk && `Voltage differs ${dv.toFixed(1)} % – use a transformer / converter.`, !kOk && 'Shore capacity too small for the load – shed load or request higher capacity.', !eOk && 'Different earthing systems – use an isolation transformer so the vessel IT system is not earthed by the shore supply.'].filter(Boolean);
          return { results: [R('Shore current at vessel voltage', i, 'A', 0, null, true), R('Apparent power', s, 'kVA', 0, kOk ? 'ok' : 'bad'), R('Voltage difference', dv, '%', 1, vOk ? 'ok' : 'bad'), R('Frequency', fOk ? 'match' : 'MISMATCH', '', 0, fOk ? 'ok' : 'bad'), R('Shore cables needed', nc, '', 0), R('Shore breaker (std ≥ I)', std(STD_BREAKERS, i) || '> 5000 A – select from catalogue', 'A', 0)], verdict: issues.length ? { s: 'bad', t: issues.join(' ') } : { s: 'ok', t: 'Shore supply compatible.' }, notes: ['Before closing: check phase sequence (phase-sequence relay / meter), insulation of shore cables, earth / bonding connection first, interlock with generator breakers (no paralleling unless designed).'] };
        }
      }
    ]
  });
})();
