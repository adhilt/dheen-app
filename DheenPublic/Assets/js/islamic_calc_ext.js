// === DHEEN EXTENDED 4-MADHHAB ISLAMIC CALCULATORS & FIQH SUITE ===
// Pure 4-Madhhab separation via getFiqhMadhab() — zero cross-madhhab mixing.
// All UI strings resolve via window._itT (checks _ISLAMIC_TOOLS_I18N then _ICX_I18N).
(function () {
  'use strict';

  const EXT_IDS = [
    'safar', 'udhiyah', 'qazaZakat', 'zakatElig', 'khultah',
    'qazaSalah', 'haydRef', 'mahrIddah', 'nafaqah', 'goldSwap',
    'ribaBiz', 'luqatah', 'wasiyyah', 'diyah', 'waterUnits',
    'highLat', 'nadhrHunt', 'rada', 'talaq', 'modernFiqh', 'futureFiqh'
  ];

  function _t(key, vars) {
    if (typeof window._itT === 'function') return window._itT(key, vars);
    const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
    const ext = window._ICX_I18N || {};
    let s = (ext[lang] && ext[lang][key]) || (ext.en && ext.en[key]) || (ext.ml && ext.ml[key]) || key;
    if (vars && typeof vars === 'object') {
      for (const [k, v] of Object.entries(vars)) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(v));
    }
    return s;
  }
  function _m() {
    return (typeof getFiqhMadhab === 'function') ? getFiqhMadhab() : (localStorage.getItem('dheen_fiqh_madhab') || 'shafii');
  }
  function _suf(m) {
    const id = m || _m();
    return id === 'hanafi' ? 'ha' : id === 'maliki' ? 'ma' : id === 'hanbali' ? 'hb' : 'sh';
  }
  function _mCap(m) {
    const id = m || _m();
    if (typeof txExt === 'function') {
      return txExt(id === 'hanafi' ? 'madhabHanafi' : id === 'maliki' ? 'madhabMaliki' : id === 'hanbali' ? 'madhabHanbali' : 'madhabShafii');
    }
    return id === 'hanafi' ? 'Hanafi' : id === 'maliki' ? 'Maliki' : id === 'hanbali' ? 'Hanbali' : "Shafi'i";
  }
  function _get(k, fb) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? fb : v; } catch (e) { return fb; } }
  function _set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function _num(v, min, max) {
    const n = parseFloat(v);
    if (!isFinite(n)) return min != null ? min : 0;
    let out = n;
    if (min != null) out = Math.max(min, out);
    if (max != null) out = Math.min(max, out);
    return out;
  }
  function _int(v, min, max) { return Math.round(_num(v, min, max)); }
  function _fmt(n, d) { return (Number(n) || 0).toLocaleString(undefined, { maximumFractionDigits: d === undefined ? 2 : d }); }
  function _esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function _det(title, body, open) {
    return `<details class="zk-details" ${open ? 'open' : ''}><summary><span>${title}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body" style="white-space:pre-line;">${body}</div></div></details>`;
  }
  function _fg(items) {
    return (typeof window._renderFinalGiveHtml === 'function') ? window._renderFinalGiveHtml(items) : '';
  }
  function _pick(id, on, title, desc, attr) {
    const chk = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    return `<button type="button" class="zk-pick-row ${on ? 'is-on' : ''}" ${attr}="${id}" aria-pressed="${on}"><span class="zk-pick-copy"><span class="zk-pick-title">${title}</span>${desc ? `<span class="zk-pick-desc">${desc}</span>` : ''}</span><span class="zk-chk" aria-hidden="true">${on ? chk : ''}</span></button>`;
  }
  function _hdr(backId, backLbl, title) {
    return `<div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="${backId}">← ${backLbl}</button></div>` +
      (title ? `<div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.96em;">${title}</h4></div>` : '');
  }
  function _pillSeg(attr, opts, cur) {
    return `<div class="zk-seg-sm" style="flex-wrap:wrap;">${opts.map(([v, l]) => `<button type="button" class="zk-pill ${String(cur) === String(v) ? 'active' : ''}" ${attr}="${v}">${l}</button>`).join('')}</div>`;
  }

  window._isExtCalcSection = (sec) => EXT_IDS.includes(sec);

  // =========================================================================
  // 1. PURE FIQH ENGINES (Node-tested across ALL 4 madhhabs!)
  // =========================================================================

  // Prayer hour anchors (local solar clock approx. for prayer counting between Arrival & Departure)
  const _PRAYER_MINS = [5 * 60 + 15, 12 * 60 + 30, 15 * 60 + 45, 18 * 60 + 15, 19 * 60 + 30]; // Fajr, Dhuhr, Asr, Maghrib, Isha
  function _countPrayersBetween(arrMs, depMs) {
    if (!isFinite(arrMs) || !isFinite(depMs) || depMs <= arrMs) return { incl: 0, excl: 0, fullDaysExcl: 0, totalHours: 0, totalDays: 0 };
    const totalHours = (depMs - arrMs) / 3600000;
    const totalDays = totalHours / 24;
    const a = new Date(arrMs), d = new Date(depMs);
    const aDay = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const dDay = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const daySpan = Math.round((dDay - aDay) / 86400000);
    // Shafi'i / Maliki: exclude arrival day (even night arrival per Tuhfah!) and departure day
    const fullDaysExcl = Math.max(0, daySpan - 1);
    const countOnDay = (dayUtcMs, isArr, isDep) => {
      let c = 0;
      const aMin = a.getHours() * 60 + a.getMinutes();
      const dMin = d.getHours() * 60 + d.getMinutes();
      for (const pm of _PRAYER_MINS) {
        if (isArr && pm < aMin) continue;
        if (isDep && pm > dMin) continue;
        c++;
      }
      return c;
    };
    let incl = 0;
    if (daySpan === 0) {
      incl = countOnDay(aDay, true, true);
    } else {
      incl += countOnDay(aDay, true, false);
      incl += Math.max(0, daySpan - 1) * 5;
      incl += countOnDay(dDay, false, true);
    }
    const excl = fullDaysExcl * 5;
    return { incl, excl, fullDaysExcl, totalHours, totalDays, daySpan };
  }

  function _computeSafar(inp, madhab) {
    const m = madhab || _m();
    const oneWayKm = Math.max(0, Number(inp.distanceKm) || 0);
    const minKm = m === 'shafii' ? 132 : (m === 'hanafi' ? 77.25 : 88.7);
    const arrMs = inp.arrIso ? new Date(inp.arrIso).getTime() : NaN;
    const depMs = inp.depIso ? new Date(inp.depIso).getTime() : NaN;
    const stats = _countPrayersBetween(arrMs, depMs);
    const purpose = inp.purpose || 'valid'; // valid | leisure | sinful | aimless
    const stayType = inp.stayType || 'fixed'; // fixed | mutaraddid | hajj_makkah
    const route = inp.route || 'land'; // land | sea | air
    const wifeTabia = !!inp.wifeTabia;
    const wifesTown = !!inp.wifesTown;
    const marriedTown = !!inp.marriedTown;
    const watanAsli = !!inp.watanAsli;
    const returnedMidway = !!inp.returnedMidway;
    const expectOver4 = !!inp.expectOver4;
    const onMoving = !!inp.onMoving;
    const shafiiClassic89 = !!inp.shafiiUse89;

    const effMinKm = (m === 'shafii' && shafiiClassic89) ? 88.7 : minKm;
    const meetsDist = oneWayKm >= effMinKm - 1e-6;
    let canQasr = meetsDist;
    let canJam = meetsDist && (m !== 'hanafi');
    let qasrStatus = 'allowed'; // allowed | wajib | sunnah | afdal | itmam_better | muqim | invalid_purpose | no_dist
    let jamStatus = m === 'hanafi' ? 'forbidden' : 'allowed';
    const flags = [];

    if (!meetsDist) {
      canQasr = false; canJam = false; qasrStatus = 'no_dist'; jamStatus = 'no_dist';
      flags.push('sfFlagShort');
    } else if (returnedMidway) {
      canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
      flags.push('sfFlagReturnMid');
    } else if (purpose === 'aimless') {
      canQasr = false; canJam = false; qasrStatus = 'invalid_purpose'; jamStatus = 'invalid_purpose';
      flags.push('sfFlagAimless');
    } else if (m === 'shafii' && purpose === 'leisure') {
      canQasr = false; canJam = false; qasrStatus = 'invalid_purpose'; jamStatus = 'invalid_purpose';
      flags.push('sfFlagLeisureSh');
    } else if (purpose === 'sinful' && m !== 'hanafi') {
      canQasr = false; canJam = false; qasrStatus = 'invalid_purpose'; jamStatus = 'invalid_purpose';
      flags.push('sfFlagSinful');
    } else if (m === 'hanafi' && watanAsli) {
      canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'forbidden';
      flags.push('sfFlagWatanAsli');
    } else if (m === 'maliki' && wifesTown) {
      canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
      flags.push('sfFlagWifesTownMa');
    } else if (m === 'hanbali' && marriedTown) {
      canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
      flags.push('sfFlagMarriedTownHb');
    } else if (m === 'shafii' && stayType === 'hajj_makkah') {
      canQasr = true; canJam = true; qasrStatus = oneWayKm >= 198 ? 'afdal' : 'itmam_better';
      flags.push('sfFlagHajjMakkahSh');
    } else {
      // Stay duration check per pure madhhab!
      if (m === 'shafii') {
        if (stayType === 'mutaraddid') {
          if (expectOver4) {
            canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
            flags.push('sfFlagExpect4Sh');
          } else if (stats.fullDaysExcl >= 18) {
            canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
            flags.push('sfFlagOver18Sh');
          } else {
            qasrStatus = 'itmam_better';
            flags.push('sfFlagMutaraddid18Sh');
          }
        } else if (stats.fullDaysExcl >= 4) {
          if (onMoving) {
            canQasr = true; canJam = true; qasrStatus = oneWayKm >= 198 ? 'afdal' : 'itmam_better';
            flags.push('sfFlagMovingSh');
          } else {
            canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
            flags.push('sfFlagStay4Sh');
          }
        } else {
          qasrStatus = oneWayKm >= 198 ? 'afdal' : 'itmam_better';
          if (stats.totalDays >= 3.5 && stats.fullDaysExcl === 3) flags.push('sfFlag3DaysExclSh');
        }
        if (wifeTabia) flags.push('sfFlagWifeTabia');
      } else if (m === 'hanafi') {
        if (stayType === 'mutaraddid') {
          qasrStatus = 'wajib'; jamStatus = 'forbidden';
          flags.push('sfFlagMutaraddidHa');
        } else if (stats.totalHours >= 15 * 24) {
          canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'forbidden';
          flags.push('sfFlagStay15Ha');
        } else {
          qasrStatus = 'wajib'; jamStatus = 'forbidden';
          if (stats.totalHours > 14 * 24) flags.push('sfFlag14d23hHa');
        }
        flags.push('sfFlagHaNoJam');
      } else if (m === 'maliki') {
        if (stayType === 'mutaraddid') {
          qasrStatus = 'sunnah';
          flags.push('sfFlagMutaraddidMa');
        } else if (stats.fullDaysExcl >= 4 && stats.excl >= 20) {
          canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
          flags.push('sfFlagStay4Ma');
        } else {
          qasrStatus = 'sunnah';
          if (stats.fullDaysExcl === 4 && stats.excl < 20) flags.push('sfFlag19PrayersMa');
        }
        if (route === 'sea') {
          canJam = false; jamStatus = 'no_sea_jam';
          flags.push('sfFlagNoSeaJamMa');
        } else if (canJam) {
          jamStatus = 'moving_only';
          flags.push('sfFlagManhalOnlyMa');
        }
      } else {
        // Hanbali: COUNTS arrival & departure days (>20 obligatory prayers = Muqim!)
        if (stayType === 'mutaraddid') {
          if (expectOver4) {
            canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
            flags.push('sfFlagExpect4Hb');
          } else {
            qasrStatus = 'afdal';
            flags.push('sfFlagMutaraddidHb');
          }
        } else if (stats.incl > 20) {
          canQasr = false; canJam = false; qasrStatus = 'muqim'; jamStatus = 'muqim';
          flags.push('sfFlagOver20Hb');
        } else {
          qasrStatus = 'afdal';
          if (stats.incl === 20) flags.push('sfFlagExact20Hb');
        }
        if (canJam) flags.push('sfFlagHbAvoidJam');
      }
    }
    return { madhab: m, minKm: effMinKm, oneWayKm, meetsDist, canQasr, canJam, qasrStatus, jamStatus, stats, flags };
  }
  window._computeSafar = _computeSafar;

  // Udhiyah & Aqiqah pure engine
  function _computeUdhiyah(inp, madhab) {
    const m = madhab || _m();
    const wealthSurplus = Math.max(0, Number(inp.wealthSurplus) || 0);
    const silverRate = Math.max(0, Number(inp.silverRate) || 0);
    const nisabVal = silverRate * 612.36;
    const isResident = inp.isResident !== false;
    const isOblig = (m === 'hanafi') && isResident && silverRate > 0 && wealthSurplus >= nisabVal;
    const isNadhr = !!inp.isNadhr;
    const share7Valid = (m !== 'maliki');
    const lastDayDh = (m === 'shafii') ? 13 : 12;
    const gender = inp.aqiqahGender === 'girl' ? 'girl' : 'boy';
    const aqSheep = (m === 'maliki') ? 1 : (gender === 'boy' ? 2 : 1);
    const aqCow7Valid = (m === 'shafii' || m === 'hanafi');
    let day1Note = 'sameDay';
    if (inp.afterMaghrib) day1Note = 'nextDay';
    return { madhab: m, isOblig, status: isOblig ? 'wajib' : 'sunnah', nisabVal, share7Valid, lastDayDh, isNadhr, aqSheep, aqCow7Valid, day1Note };
  }
  window._computeUdhiyah = _computeUdhiyah;

  // Qaza Zakat (multi-year compounding × 0.975 while wealth stays intact!)
  function _computeQazaZakat(inp, madhab) {
    const m = madhab || _m();
    const startBal = Math.max(0, Number(inp.balance) || 0);
    const years = Math.max(1, Math.min(40, Math.floor(Number(inp.years) || 1)));
    const nisabVal = Math.max(0, Number(inp.nisabVal) || 0);
    const stayedIntact = inp.stayedIntact !== false;
    const rows = [];
    let rem = startBal, totalDue = 0;
    for (let y = 1; y <= years; y++) {
      if (nisabVal > 0 && rem < nisabVal) {
        rows.push({ y, base: rem, due: 0, below: true });
        break;
      }
      const due = rem * 0.025;
      totalDue += due;
      rows.push({ y, base: rem, due, below: false });
      if (stayedIntact && (m === 'shafii' || m === 'hanafi' || m === 'hanbali')) rem -= due;
    }
    return { madhab: m, rows, totalDue, finalRem: rem, stayedIntact };
  }
  window._computeQazaZakat = _computeQazaZakat;

  // Zakat Eligibility (8 Asnaf)
  function _computeZakatElig(inp, madhab) {
    const m = madhab || _m();
    const rel = inp.rel || 'stranger'; // stranger|parent|child|spouse_to_husband|husband_to_wife|sibling|hashim|muttalib
    const netSurplus = Math.max(0, Number(inp.netSurplus) || 0);
    const silverNisab = Math.max(0, Number(inp.silverRate) || 0) * 612.36;
    const yearNeed = Math.max(0, Number(inp.yearNeed) || 0);
    const yearIncome = Math.max(0, Number(inp.yearIncome) || 0);
    const barredRel = rel === 'parent' || rel === 'child' || rel === 'hashim' ||
      (rel === 'muttalib' && (m === 'shafii' || m === 'hanbali')) ||
      (rel === 'husband_to_wife' && (m !== 'none')) ||
      (rel === 'spouse_to_husband' && m === 'hanafi');
    let finElig = false, basis = 'kifayah';
    if (m === 'hanafi') {
      basis = 'silver_nisab';
      finElig = silverNisab > 0 ? netSurplus < silverNisab : true;
    } else {
      basis = 'kifayah';
      finElig = yearNeed > 0 ? yearIncome < yearNeed : false;
    }
    const eligible = !barredRel && finElig;
    return { madhab: m, eligible, barredRel, finElig, basis, minRecipients: m === 'shafii' ? 3 : 1, silverNisab };
  }
  window._computeZakatElig = _computeZakatElig;

  // Partnership Zakat (Khultah)
  function _computeKhultah(inp, madhab) {
    const m = madhab || _m();
    const assetType = inp.assetType || 'cash'; // cash|trade|crop|livestock
    const s1 = Math.max(0, Number(inp.partner1) || 0);
    const s2 = Math.max(0, Number(inp.partner2) || 0);
    const nisab = Math.max(0, Number(inp.nisab) || 0);
    const bothMuslim = inp.bothMuslim !== false;
    let combinedApplies = false;
    if (bothMuslim) {
      if (m === 'shafii') combinedApplies = true;
      else if (m === 'hanbali') combinedApplies = (assetType === 'livestock');
      else if (m === 'maliki') combinedApplies = (assetType === 'livestock') && (s1 >= nisab && s2 >= nisab);
    }
    const tot = s1 + s2;
    const dueP1 = combinedApplies ? (tot >= nisab) : (s1 >= nisab);
    const dueP2 = combinedApplies ? (tot >= nisab) : (s2 >= nisab);
    return { madhab: m, combinedApplies, total: tot, dueP1, dueP2, share1Due: dueP1 ? (assetType === 'crop' ? s1 * 0.1 : s1 * 0.025) : 0, share2Due: dueP2 ? (assetType === 'crop' ? s2 * 0.1 : s2 * 0.025) : 0 };
  }
  window._computeKhultah = _computeKhultah;

  // Qaza Salah & Deceased Prayer Fidyah (calculator only — NO home tracker!)
  function _computeQazaSalah(inp, madhab) {
    const m = madhab || _m();
    const totalDays = Math.max(0, Math.floor(Number(inp.days) || 0));
    const haydDays = Math.max(0, Math.min(totalDays, Math.floor(Number(inp.haydDays) || 0)));
    const netDays = Math.max(0, totalDays - haydDays);
    const perDay = (m === 'hanafi') ? 6 : 5; // Hanafi includes Witr!
    const totalPrayers = netDays * perDay;
    const deceasedFidyahValid = (m === 'hanafi');
    const fidyahKg = deceasedFidyahValid ? totalPrayers * 1.75 : 0;
    return { madhab: m, netDays, perDay, totalPrayers, deceasedFidyahValid, fidyahKg };
  }
  window._computeQazaSalah = _computeQazaSalah;

  // Hayd / Nifas / Istihadah Fiqh Duration Checker (NO period tracker!)
  function _computeHaydCheck(inp, madhab) {
    const m = madhab || _m();
    const kind = inp.kind === 'nifas' ? 'nifas' : 'hayd';
    const hrs = Math.max(0, Number(inp.hours) || 0);
    const gapDays = Math.max(0, Number(inp.gapDays) || 0);
    const minH = m === 'hanafi' ? 72 : (m === 'maliki' ? 0.01 : 24);
    const maxH = (m === 'hanafi' ? 10 : 15) * 24;
    const minTuhrD = m === 'hanbali' ? 13 : 15;
    const maxNifasD = (m === 'hanafi' || m === 'hanbali') ? 40 : 60;
    if (kind === 'nifas') {
      const days = hrs / 24;
      const isIstihadah = days > maxNifasD;
      return { madhab: m, kind, maxNifasD, isIstihadah, excessDays: Math.max(0, days - maxNifasD), wuduPerFard: m !== 'maliki' };
    }
    const belowMin = hrs < minH;
    const aboveMax = hrs > maxH;
    const shortTuhr = gapDays > 0 && gapDays < minTuhrD;
    return { madhab: m, kind, minH, maxH, minTuhrD, belowMin, aboveMax, shortTuhr, status: (belowMin || aboveMax || shortTuhr) ? 'istihadah' : 'hayd', wuduPerFard: m !== 'maliki' };
  }
  window._computeHaydCheck = _computeHaydCheck;

  // Mahr & Iddah
  function _computeMahrIddah(inp, madhab) {
    const m = madhab || _m();
    const sRate = Math.max(0, Number(inp.silverRate) || 0);
    const gRate = Math.max(0, Number(inp.goldRate) || 0);
    const minSilverG = m === 'hanafi' ? 30.618 : (m === 'maliki' ? 8.925 : 0);
    const minGoldG = m === 'maliki' ? 1.06 : 0;
    const fatimiG = m === 'hanafi' ? 1530.9 : 1487.5;
    const caseType = inp.caseType || 'divorce'; // divorce|widow|khul|precons|khalwah|pregnant
    let iddahKey = 'miIddahDiv_' + _suf(m);
    if (caseType === 'widow') iddahKey = 'miIddahWidow';
    else if (caseType === 'pregnant') iddahKey = 'miIddahPreg';
    else if (caseType === 'khul') iddahKey = 'miIddahKhul_' + _suf(m);
    else if (caseType === 'precons') iddahKey = 'miIddahNone';
    else if (caseType === 'khalwah') iddahKey = (m === 'hanafi' || m === 'hanbali') ? 'miIddahKhalwahYes' : 'miIddahKhalwahNo';
    return { madhab: m, minSilverG, minGoldG, minVal: Math.max(minSilverG * sRate, minGoldG * gRate), fatimiG, fatimiVal: fatimiG * sRate, iddahKey };
  }
  window._computeMahrIddah = _computeMahrIddah;

  // Nafaqah
  function _computeNafaqah(inp, madhab) {
    const m = madhab || _m();
    const tier = inp.tier || 'mid'; // rich|mid|poor
    const muddKg = Math.max(0.6, Math.min(0.9, Number(inp.muddKg) || 0.675));
    const grainPrice = Math.max(0, Number(inp.grainPrice) || 0);
    const nashizah = !!inp.nashizah;
    const muddsPerDay = tier === 'rich' ? 2 : (tier === 'poor' ? 1 : 1.5);
    const dayKg = (m === 'shafii' && !nashizah) ? muddsPerDay * muddKg : 0;
    return { madhab: m, nashizah, muddsPerDay, dayKg, monthKg: dayKg * 30, dayCost: dayKg * grainPrice, monthCost: dayKg * 30 * grainPrice, pastDebtStays: m !== 'hanafi' };
  }
  window._computeNafaqah = _computeNafaqah;

  // Gold Exchange Checker (Bay' al-Sarf — Anti-Riba!)
  function _computeGoldSwap(inp) {
    const oldG = Math.max(0, Number(inp.oldG) || 0);
    const newG = Math.max(0, Number(inp.newG) || 0);
    const charge = Math.max(0, Number(inp.makingCharge) || 0);
    const delayed = !!inp.delayed;
    const separateCash = !!inp.separateCash;
    if (separateCash && !delayed) return { halal: true, reason: 'gsHalalSep' };
    if (delayed) return { halal: false, reason: 'gsHaramDelay' };
    if (Math.abs(oldG - newG) > 1e-4) return { halal: false, reason: 'gsHaramWeight' };
    if (charge > 0) return { halal: false, reason: 'gsHaramCharge' };
    return { halal: true, reason: 'gsHalalEqual' };
  }
  window._computeGoldSwap = _computeGoldSwap;

  // Riba Purification & Mudarabah / Musharakah
  function _computeRibaBiz(inp) {
    const interest = Math.max(0, Number(inp.interest) || 0);
    const cap1 = Math.max(0, Number(inp.cap1) || 0);
    const cap2 = Math.max(0, Number(inp.cap2) || 0);
    const profitPct1 = Math.max(0, Math.min(100, Number(inp.profitPct1) || 0));
    const result = Number(inp.netResult) || 0;
    const totCap = cap1 + cap2;
    if (result >= 0) {
      return { purify: interest, isProfit: true, share1: result * (profitPct1 / 100), share2: result * ((100 - profitPct1) / 100), lossRatio1: totCap > 0 ? (cap1 / totCap) * 100 : 0 };
    }
    const loss = Math.abs(result);
    return { purify: interest, isProfit: false, share1: totCap > 0 ? -(loss * cap1 / totCap) : 0, share2: totCap > 0 ? -(loss * cap2 / totCap) : 0, lossRatio1: totCap > 0 ? (cap1 / totCap) * 100 : 0 };
  }
  window._computeRibaBiz = _computeRibaBiz;

  // Luqatah
  function _computeLuqatah(inp, madhab) {
    const m = madhab || _m();
    const inHaram = !!inp.inHaram;
    const val = Math.max(0, Number(inp.val) || 0);
    const silverRate = Math.max(0, Number(inp.silverRate) || 0);
    const hanafi10Dirham = silverRate * 30.618;
    if (inHaram) return { madhab: m, announce: 'neverOwn', hawlStart: 'never' };
    if (inp.trivial) return { madhab: m, announce: m === 'hanafi' ? (val < hanafi10Dirham ? 'briefDays' : 'oneYear') : 'briefDays', hawlStart: 'afterTamalluk' };
    return { madhab: m, announce: 'oneYear', hawlStart: 'afterTamalluk', hanafi10Dirham };
  }
  window._computeLuqatah = _computeLuqatah;

  // Wasiyyah Pro-Rata & Marad al-Mawt
  function _computeWasiyyah(inp) {
    const estate = Math.max(0, Number(inp.estate) || 0);
    const w1 = Math.max(0, Number(inp.w1) || 0);
    const w2 = Math.max(0, Number(inp.w2) || 0);
    const muhabat = Math.max(0, (Number(inp.marketVal) || 0) - (Number(inp.soldVal) || 0));
    const toHeir = !!inp.toHeir;
    const thirdCap = estate / 3;
    const nonHeirSum = toHeir ? w1 + w2 : w1 + w2 + muhabat;
    const scale = (nonHeirSum > thirdCap && nonHeirSum > 0) ? (thirdCap / nonHeirSum) : 1;
    return { thirdCap, muhabat, scaled: scale < 1, p1: w1 * scale, p2: w2 * scale, pMuh: toHeir ? 0 : muhabat * scale, heirBlocked: toHeir && muhabat > 0, remEstate: Math.max(0, estate - Math.min(thirdCap, nonHeirSum)) };
  }
  window._computeWasiyyah = _computeWasiyyah;

  // Diyah, Arsh & Kaffarat al-Qatl
  function _computeDiyah(inp, madhab) {
    const m = madhab || _m();
    const pct = Math.max(0, Math.min(100, Number(inp.organPct) || 100));
    const isFemale = !!inp.isFemale;
    const intentional = !!inp.intentional;
    const goldRate = Math.max(0, Number(inp.goldRate) || 0);
    const silverRate = Math.max(0, Number(inp.silverRate) || 0);
    let effPct = pct;
    if (isFemale) {
      if ((m === 'maliki' || m === 'hanbali') && pct <= 33.34) effPct = pct;
      else effPct = pct * 0.5;
    }
    const camels = (100 * effPct) / 100;
    const goldG = (4250 * effPct) / 100;
    const silverFullG = (m === 'hanafi') ? 30618 : 35700;
    const silverG = (silverFullG * effPct) / 100;
    return { madhab: m, effPct, camels, goldG, silverG, goldVal: goldG * goldRate, silverVal: silverG * silverRate, intentional, qatlFasts: (!intentional && pct >= 100) ? 60 : 0 };
  }
  window._computeDiyah = _computeDiyah;

  // Water Purity (2 Qullah / Well-Tank) & Classical Units
  function _computeWaterPurity(inp, madhab) {
    const m = madhab || _m();
    const L = Math.max(0, Number(inp.lenCm) || 0);
    const W = Math.max(0, Number(inp.widCm) || 0);
    const H = Math.max(0, Number(inp.htCm) || 0);
    const changed = !!inp.changed; // color, smell, or taste changed
    const liters = (L * W * H) / 1000;
    const areaSqFt = (L / 30.48) * (W / 30.48);
    if (changed) return { madhab: m, pure: false, reason: 'wpImpureChanged', liters, areaSqFt };
    if (m === 'maliki') return { madhab: m, pure: true, reason: 'wpPureMaliki', liters, areaSqFt };
    if (m === 'hanafi') return { madhab: m, pure: areaSqFt >= 225, reason: areaSqFt >= 225 ? 'wpPureLarge' : 'wpImpureSmallHa', liters, areaSqFt };
    return { madhab: m, pure: liters >= 190, reason: liters >= 216 ? 'wpPureLarge' : (liters >= 190 ? 'wpPureBorderQullah' : 'wpImpureSmallSh'), liters, areaSqFt };
  }
  window._computeWaterPurity = _computeWaterPurity;

  const _UNIT_GRAMS = { mithqal_std: 4.25, mithqal_ha: 4.374, dirham_std: 2.975, dirham_ha: 3.0618, mudd_g: 675, sa_g: 2700, wasq_g: 810000 };
  const _UNIT_KM = { hashimi_mile: 1.848, farsakh: 5.544, marhalah_sh: 66, marhalah_arab: 44.35 };
  window._UNIT_GRAMS = _UNIT_GRAMS;
  window._UNIT_KM = _UNIT_KM;

  // Hydroponics / Vertical Farm Ushr calculator (pure 4-madhhab)
  function _computeHydroUshr(inp, madhab) {
    const m = madhab || _m();
    const isStaple = inp.cropKind !== 'veg';
    const kg = Math.max(0, Number(inp.kg) || 0);
    const minKg = m === 'hanafi' ? 0 : 653;
    if (!isStaple && m !== 'hanafi') return { madhab: m, dueKg: 0, rate: 0, reason: 'fuHydroVegExempt' };
    if (kg < minKg) return { madhab: m, dueKg: 0, rate: 0.05, reason: 'zBelowNisab' };
    return { madhab: m, dueKg: kg * 0.05, rate: 0.05, reason: 'fuHydroDue5' };
  }
  window._computeHydroUshr = _computeHydroUshr;

  // Rada' Foster Kinship Checker
  function _computeRada(inp, madhab) {
    const m = madhab || _m();
    const ageMo = Math.max(0, Number(inp.ageMonths) || 0);
    const sessions = Math.max(0, Math.floor(Number(inp.sessions) || 0));
    const maxMo = m === 'hanafi' ? 30 : (m === 'maliki' ? 26 : 24);
    const minSess = (m === 'shafii' || m === 'hanbali') ? 5 : 1;
    const mahram = (ageMo <= maxMo) && (sessions >= minSess);
    return { madhab: m, mahram, maxMo, minSess, ageMo, sessions };
  }
  window._computeRada = _computeRada;

  // Talaq Count (STRICT 4-MADHHAB AHL AL-SUNNAH CONSENSUS: 3 in one sitting = 3!)
  function _computeTalaq(inp) {
    const prev = Math.max(0, Math.min(2, Math.floor(Number(inp.prevCount) || 0)));
    const pronounced = Math.max(1, Math.min(3, Math.floor(Number(inp.pronounced) || 1)));
    const extremeInsane = !!inp.insane;
    if (extremeInsane) return { effective: 0, total: prev, status: 'tqInsaneNoEffect' };
    const total = Math.min(3, prev + pronounced);
    return { effective: pronounced, total, status: total >= 3 ? 'tqBaynunahKubra' : 'tqRajiValid' };
  }
  window._computeTalaq = _computeTalaq;

  // =========================================================================
  // 2. SEARCHABLE GROUPED CALCULATOR HOME MENU (27 standalone tools!)
  // =========================================================================
  window._renderFullCalcMenu = function (scrEl, ftrEl, onSelectOption) {
    const groups = [
      ['cmGrpCore', [
        ['fitr', 'wheat', '', 'cmOptFitrT', 'cmOptFitrS'],
        ['annual', 'wallet', '', 'cmOptAnnualT', 'cmOptAnnualS'],
        ['qazaZakat', 'history', 'is-gold', 'cxQazaZkT', 'cxQazaZkS'],
        ['zakatElig', 'user-check', '', 'cxEligT', 'cxEligS'],
        ['khultah', 'users', 'is-gold', 'cxKhultahT', 'cxKhultahS'],
        ['fidyah', 'utensils', 'is-gold', 'cmOptFidyahT', 'cmOptFidyahS'],
        ['kaffarah', 'scale', 'is-rose', 'cmOptKaffT', 'cmOptKaffS'],
        ['hawl', 'calendar-clock', 'is-gold', 'cmOptHawlT', 'cmOptHawlS'],
        ['faraid', 'pie-chart', 'is-gold', 'cmOptFaraidT', 'cmOptFaraidS']
      ]],
      ['cmGrpTravel', [
        ['safar', 'plane', '', 'cxSafarT', 'cxSafarS'],
        ['dam', 'flame', 'is-rose', 'cmOptDamT', 'cmOptDamS'],
        ['udhiyah', 'sparkles', 'is-gold', 'cxUdhiyahT', 'cxUdhiyahS'],
        ['nadhrHunt', 'shield', 'is-gold', 'cxNadhrT', 'cxNadhrS'],
        ['qazaSalah', 'clock', 'is-rose', 'cxQazaSalahT', 'cxQazaSalahS'],
        ['highLat', 'sun', 'is-gold', 'cxHighLatT', 'cxHighLatS']
      ]],
      ['cmGrpFamily', [
        ['waterUnits', 'droplets', '', 'cxWaterT', 'cxWaterS'],
        ['haydRef', 'info', 'is-rose', 'cxHaydT', 'cxHaydS'],
        ['mahrIddah', 'heart', 'is-gold', 'cxMahrT', 'cxMahrS'],
        ['nafaqah', 'home', '', 'cxNafaqahT', 'cxNafaqahS'],
        ['rada', 'baby', 'is-gold', 'cxRadaT', 'cxRadaS'],
        ['talaq', 'file-warning', 'is-rose', 'cxTalaqT', 'cxTalaqS'],
        ['goldSwap', 'repeat', 'is-gold', 'cxGoldSwapT', 'cxGoldSwapS'],
        ['ribaBiz', 'percent', 'is-rose', 'cxRibaBizT', 'cxRibaBizS'],
        ['luqatah', 'search', 'is-gold', 'cxLuqatahT', 'cxLuqatahS'],
        ['wasiyyah', 'scroll-text', 'is-gold', 'cxWasiyyahT', 'cxWasiyyahS'],
        ['diyah', 'alert-triangle', 'is-rose', 'cxDiyahT', 'cxDiyahS']
      ]],
      ['cmGrpFuture', [
        ['modernFiqh', 'smartphone', '', 'cxModernT', 'cxModernS'],
        ['futureFiqh', 'cpu', 'is-gold', 'cxFutureT', 'cxFutureS']
      ]]
    ];
    scrEl.innerHTML = `
      <div class="zk-step-head">
        <h4 class="zk-step-title">${_t('cmMenuTitle')}</h4>
        <p class="zk-step-sub">${_t('cmMenuSub')}</p>
      </div>
      <div class="zk-field" style="margin-bottom:8px;">
        <input type="search" id="cm-search-in" class="zk-input" placeholder="${_esc(_t('cxSearchPh'))}" autocomplete="off">
      </div>
      <div id="cm-groups-host" style="display:flex;flex-direction:column;gap:12px;">
        ${groups.map(([gk, items]) => `
          <div class="cm-grp-block" data-cmgrp="${gk}">
            <div style="font-size:0.74rem;font-weight:800;letter-spacing:0.03em;text-transform:uppercase;color:var(--zk-emerald-ink);opacity:0.86;margin:2px 2px 6px;">${_t(gk)}</div>
            <div class="cm-menu-list">
              ${items.map(([id, ico, cls, tk, sk]) => `
                <button type="button" class="cm-menu-card" data-cmopt="${id}" data-cmtxt="${_esc((_t(tk) + ' ' + _t(sk) + ' ' + id).toLowerCase())}">
                  <span class="it-hub-ico ${cls}"><i data-lucide="${ico}" style="width:16px;height:16px;"></i></span>
                  <span class="cm-menu-copy">
                    <span class="cm-menu-title">${_t(tk)}</span>
                    <span class="cm-menu-sub">${_t(sk)}</span>
                  </span>
                  <span class="cm-menu-chev" aria-hidden="true">›</span>
                </button>`).join('')}
            </div>
          </div>`).join('')}
      </div>`;
    ftrEl.innerHTML = '';
    scrEl.querySelectorAll('[data-cmopt]').forEach(b => { b.onclick = () => onSelectOption(b.dataset.cmopt); });
    const sIn = scrEl.querySelector('#cm-search-in');
    if (sIn) sIn.oninput = () => {
      const q = sIn.value.trim().toLowerCase();
      scrEl.querySelectorAll('.cm-grp-block').forEach(grp => {
        let vis = 0;
        grp.querySelectorAll('[data-cmopt]').forEach(card => {
          const hit = !q || (card.dataset.cmtxt || '').includes(q);
          card.style.display = hit ? '' : 'none';
          if (hit) vis++;
        });
        grp.style.display = vis > 0 ? '' : 'none';
      });
    };
  };

  // =========================================================================
  // 3. UI FLOW RENDERERS FOR ALL 21 EXTENDED CALCULATORS
  // =========================================================================

  function _defaultDateTimeLocal(daysOffset, hh, mm) {
    const d = new Date(Date.now() + daysOffset * 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(hh)}:${pad(mm)}`;
  }

  function _renderSafar(scrEl, ftrEl, step, onBackMenu, onSetStep) {
    const m = _m(), suf = _suf(m);
    const st = {
      distanceKm: 150, arrIso: _defaultDateTimeLocal(0, 18, 0), depIso: _defaultDateTimeLocal(4, 9, 0),
      purpose: 'valid', stayType: 'fixed', route: 'land', wifeTabia: false, wifesTown: false,
      marriedTown: false, watanAsli: false, returnedMidway: false, expectOver4: false, onMoving: false,
      shafiiUse89: false, roundTrip: false, ..._get('dheen_safar_v1', {})
    };
    if (step === 'pick') {
      scrEl.innerHTML = `
        ${_hdr('cx-bk', _t('cmBackMenu'), _t('cxSafarT'))}
        ${_det(_t('sfIntroT'), _t('sfIntroB'))}
        ${_det(_t('tRulesSrcBtn'), _t('sfRules_' + suf))}
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.93em;">${_t('sfPickStayT')}</h4></div>
        <div class="zk-list">
          ${_pick('fixed', st.stayType === 'fixed', _t('sfStayFixed'), _t('sfStayFixedD'), 'data-sfst')}
          ${_pick('mutaraddid', st.stayType === 'mutaraddid', _t('sfStayMuta'), _t('sfStayMutaD_' + suf), 'data-sfst')}
          ${m === 'shafii' ? _pick('hajj_makkah', st.stayType === 'hajj_makkah', _t('sfStayHajj'), _t('sfStayHajjD'), 'data-sfst') : ''}
        </div>
        <div class="zk-group" style="margin-top:8px;">
          <div class="zk-field"><label>${_t('sfPurposeLbl')}</label>${_pillSeg('data-sfpur', [['valid', _t('sfPurValid')], ['leisure', _t('sfPurLeisure')], ['sinful', _t('sfPurSin')], ['aimless', _t('sfPurAimless')]], st.purpose)}</div>
          <div class="zk-field"><label>${_t('sfRouteLbl')}</label>${_pillSeg('data-sfroute', [['land', _t('sfRouteLand')], ['air', _t('sfRouteAir')], ['sea', _t('sfRouteSea')]], st.route)}</div>
        </div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cx-cont"><span>${_t('cmContinue')}</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cx-bk').onclick = onBackMenu;
      scrEl.querySelectorAll('[data-sfst]').forEach(b => b.onclick = () => { st.stayType = b.dataset.sfst; _set('dheen_safar_v1', st); _renderSafar(scrEl, ftrEl, 'pick', onBackMenu, onSetStep); });
      scrEl.querySelectorAll('[data-sfpur]').forEach(b => b.onclick = () => { st.purpose = b.dataset.sfpur; _set('dheen_safar_v1', st); _renderSafar(scrEl, ftrEl, 'pick', onBackMenu, onSetStep); });
      scrEl.querySelectorAll('[data-sfroute]').forEach(b => b.onclick = () => { st.route = b.dataset.sfroute; _set('dheen_safar_v1', st); _renderSafar(scrEl, ftrEl, 'pick', onBackMenu, onSetStep); });
      ftrEl.querySelector('#cx-cont').onclick = () => onSetStep('calc');
      return;
    }
    const draw = () => {
      const r = _computeSafar(st, m);
      const box = scrEl.querySelector('#sf-res'); if (!box) return;
      const qTxt = _t('sfQasr_' + r.qasrStatus);
      const jTxt = _t('sfJam_' + r.jamStatus);
      const items = [
        { title: _t('sfOutQasrLbl'), mode: 'single', value: qTxt },
        { title: _t('sfOutJamLbl'), mode: 'single', value: jTxt }
      ];
      box.innerHTML = `
        <div class="zk-summary-head">${_mCap(m)} • ${_t('sfMinDistLbl')}: ${r.minKm} km</div>
        <div class="zk-res-row"><span>${_t('sfStatFullDays')}</span><strong>${r.stats.fullDaysExcl}</strong></div>
        <div class="zk-res-row"><span>${_t('sfStatPrayersExcl')}</span><strong>${r.stats.excl}</strong></div>
        <div class="zk-res-row"><span>${_t('sfStatPrayersIncl')}</span><strong>${r.stats.incl}</strong></div>
        ${r.flags.map(fk => `<div class="zk-hint" style="color:#fde047;margin-top:3px;">• ${_t(fk)}</div>`).join('')}
        ${_fg(items)}`;
    };
    scrEl.innerHTML = `
      ${_hdr('cx-bk', _t('cmBackPick'), '')}
      <div class="zk-group">
        <div class="zk-field"><label>${_t('sfDistLbl')}</label><input type="number" step="0.1" min="0" class="zk-input" id="sf-dist" value="${st.distanceKm}"><div class="zk-hint">${_t('sfOneWayHint')}</div></div>
        ${m === 'shafii' ? `<label class="zk-check-row"><input type="checkbox" id="sf-89" ${st.shafiiUse89 ? 'checked' : ''}><span>${_t('sfSh89Lbl')}</span></label>` : ''}
        <div class="zk-field"><label>${_t('sfArrLbl')}</label><input type="datetime-local" class="zk-input" id="sf-arr" value="${st.arrIso}"></div>
        <div class="zk-field"><label>${_t('sfDepLbl')}</label><input type="datetime-local" class="zk-input" id="sf-dep" value="${st.depIso}"></div>
        <label class="zk-check-row"><input type="checkbox" id="sf-retmid" ${st.returnedMidway ? 'checked' : ''}><span>${_t('sfChkRetMid')}</span></label>
        ${st.stayType === 'mutaraddid' && (m === 'shafii' || m === 'hanbali') ? `<label class="zk-check-row"><input type="checkbox" id="sf-exp4" ${st.expectOver4 ? 'checked' : ''}><span>${_t('sfChkExp4')}</span></label>` : ''}
        ${m === 'shafii' ? `<label class="zk-check-row"><input type="checkbox" id="sf-mov" ${st.onMoving ? 'checked' : ''}><span>${_t('sfChkMoving')}</span></label><label class="zk-check-row"><input type="checkbox" id="sf-wtb" ${st.wifeTabia ? 'checked' : ''}><span>${_t('sfChkWifeTabia')}</span></label>` : ''}
        ${m === 'hanafi' ? `<label class="zk-check-row"><input type="checkbox" id="sf-watan" ${st.watanAsli ? 'checked' : ''}><span>${_t('sfChkWatanAsli')}</span></label>` : ''}
        ${m === 'maliki' ? `<label class="zk-check-row"><input type="checkbox" id="sf-wt" ${st.wifesTown ? 'checked' : ''}><span>${_t('sfChkWifesTown')}</span></label>` : ''}
        ${m === 'hanbali' ? `<label class="zk-check-row"><input type="checkbox" id="sf-mt" ${st.marriedTown ? 'checked' : ''}><span>${_t('sfChkMarriedTown')}</span></label>` : ''}
      </div>
      <div class="zk-summary" id="sf-res"></div>
      ${m === 'shafii' ? _det(_t('sfJamCondBtn'), _t('sfJamCondSh')) : ''}
      ${_det(_t('zkDeepEdgesTitle'), _t('sfEdges_' + suf))}
      ${_det(_t('tRulesSrcBtn'), _t('sfRules_' + suf))}`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cx-bk').onclick = () => onSetStep('pick');
    const bindV = (id, key) => { const el = scrEl.querySelector(id); if (el) el.oninput = () => { st[key] = el.value; _set('dheen_safar_v1', st); draw(); }; };
    const bindC = (id, key) => { const el = scrEl.querySelector(id); if (el) el.onchange = () => { st[key] = !!el.checked; _set('dheen_safar_v1', st); draw(); }; };
    bindV('#sf-dist', 'distanceKm'); bindV('#sf-arr', 'arrIso'); bindV('#sf-dep', 'depIso');
    bindC('#sf-89', 'shafiiUse89'); bindC('#sf-retmid', 'returnedMidway'); bindC('#sf-exp4', 'expectOver4');
    bindC('#sf-mov', 'onMoving'); bindC('#sf-wtb', 'wifeTabia'); bindC('#sf-watan', 'watanAsli');
    bindC('#sf-wt', 'wifesTown'); bindC('#sf-mt', 'marriedTown');
    draw();
  }

  function _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, cfg) {
    const m = _m(), suf = _suf(m);
    if (step === 'pick') {
      scrEl.innerHTML = `
        ${_hdr('cx-bk', _t('cmBackMenu'), _t(cfg.titleKey))}
        ${_det(_t(cfg.introT), _t(cfg.introB))}
        ${cfg.pickHtml ? cfg.pickHtml(m, suf) : ''}
        ${cfg.rulesKey ? _det(_t('tRulesSrcBtn'), _t(cfg.rulesKey + (cfg.rulesPerMadhab ? '_' + suf : ''))) : ''}`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cx-cont"><span>${_t('cmContinue')}</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cx-bk').onclick = onBackMenu;
      if (cfg.bindPick) cfg.bindPick(scrEl, () => _simpleTool(scrEl, ftrEl, 'pick', onBackMenu, onSetStep, cfg));
      ftrEl.querySelector('#cx-cont').onclick = () => onSetStep('calc');
      return;
    }
    scrEl.innerHTML = `
      ${_hdr('cx-bk', _t('cmBackPick'), '')}
      ${cfg.calcHtml(m, suf)}
      <div class="zk-summary" id="cx-res"></div>
      ${cfg.extraDet ? cfg.extraDet(m, suf) : ''}
      ${cfg.rulesKey ? _det(_t('tRulesSrcBtn'), _t(cfg.rulesKey + (cfg.rulesPerMadhab ? '_' + suf : ''))) : ''}`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cx-bk').onclick = () => onSetStep('pick');
    const draw = () => { const box = scrEl.querySelector('#cx-res'); if (box) box.innerHTML = cfg.drawRes(m, suf); };
    if (cfg.bindCalc) cfg.bindCalc(scrEl, draw, () => _simpleTool(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, cfg));
    draw();
  }

  window._renderExtCalcSection = function (sec, scrEl, ftrEl, step, onBackMenu, onSetStep) {
    if (sec === 'safar') return _renderSafar(scrEl, ftrEl, step, onBackMenu, onSetStep);

    if (sec === 'udhiyah') {
      const st = { wealthSurplus: '', silverRate: '', isResident: true, isNadhr: false, aqiqahGender: 'boy', afterMaghrib: false, ..._get('dheen_udhiyah_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxUdhiyahT', introT: 'udIntroT', introB: 'udIntroB', rulesKey: 'udRules', rulesPerMadhab: true,
        calcHtml: (m) => `<div class="zk-group">
          ${m === 'hanafi' ? `<div class="zk-field"><label>${_t('udWealthLbl')}</label><input type="number" step="any" min="0" id="ud-w" class="zk-input" value="${_esc(st.wealthSurplus)}"></div>
          <div class="zk-field"><label>${_t('udSilverLbl')}</label><input type="number" step="any" min="0" id="ud-sr" class="zk-input" value="${_esc(st.silverRate)}"></div>
          <label class="zk-check-row"><input type="checkbox" id="ud-res" ${st.isResident ? 'checked' : ''}><span>${_t('udResLbl')}</span></label>` : ''}
          <label class="zk-check-row"><input type="checkbox" id="ud-nadhr" ${st.isNadhr ? 'checked' : ''}><span>${_t('udNadhrLbl')}</span></label>
          <div class="zk-field"><label>${_t('udAqGenderLbl')}</label>${_pillSeg('data-udg', [['boy', _t('udBoy')], ['girl', _t('udGirl')]], st.aqiqahGender)}</div>
          <label class="zk-check-row"><input type="checkbox" id="ud-mag" ${st.afterMaghrib ? 'checked' : ''}><span>${_t('udAfterMagLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw, rer) => {
          ['#ud-w', '#ud-sr'].forEach(i => { const x = el.querySelector(i); if (x) x.oninput = () => { st[i === '#ud-w' ? 'wealthSurplus' : 'silverRate'] = x.value; _set('dheen_udhiyah_v1', st); draw(); }; });
          [['#ud-res', 'isResident'], ['#ud-nadhr', 'isNadhr'], ['#ud-mag', 'afterMaghrib']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.onchange = () => { st[k] = !!x.checked; _set('dheen_udhiyah_v1', st); draw(); }; });
          el.querySelectorAll('[data-udg]').forEach(b => b.onclick = () => { st.aqiqahGender = b.dataset.udg; _set('dheen_udhiyah_v1', st); rer(); });
        },
        drawRes: (m, suf) => {
          const r = _computeUdhiyah(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('udStatusLbl')}</span><strong>${_t(r.status === 'wajib' ? 'udWajib' : 'udSunnah')}</strong></div>
            <div class="zk-res-row"><span>${_t('udLastDayLbl')}</span><strong>${((typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[(typeof state !== 'undefined' && state && state.lang) || 'en'] && HIJRI_MONTHS_I18N[state.lang][12]) || 'Dhul Hijjah')} ${r.lastDayDh}</strong></div>
            <div class="zk-res-row"><span>${_t('udShare7Lbl')}</span><strong>${_t(r.share7Valid ? 'cxYes' : 'udShare7NoMa')}</strong></div>
            <div class="zk-res-row"><span>${_t('udAqiqahLbl')}</span><strong>${r.aqSheep} ${_t('udSheepUnit')}</strong></div>
            <div class="zk-res-row"><span>${_t('udAqDay1Lbl')}</span><strong>${_t(r.day1Note === 'nextDay' ? 'udDay1Next' : 'udDay1Same')}</strong></div>
            ${_fg([{ title: _t('cxUdhiyahT'), mode: 'single', value: _t(r.isNadhr ? 'udMeatNadhr' : 'udMeat_' + suf) }])}`;
        }
      });
    }

    if (sec === 'qazaZakat') {
      const st = { balance: '', years: 3, nisabVal: '', stayedIntact: true, ..._get('dheen_qz_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxQazaZkT', introT: 'qzIntroT', introB: 'qzIntroB', rulesKey: 'qzRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('qzBalLbl')}</label><input type="number" step="any" min="0" id="qz-b" class="zk-input" value="${_esc(st.balance)}"></div>
          <div class="zk-field"><label>${_t('qzYrsLbl')}</label><input type="number" min="1" max="40" id="qz-y" class="zk-input" value="${st.years}"></div>
          <div class="zk-field"><label>${_t('qzNisLbl')}</label><input type="number" step="any" min="0" id="qz-n" class="zk-input" value="${_esc(st.nisabVal)}"></div>
          <label class="zk-check-row"><input type="checkbox" id="qz-int" ${st.stayedIntact ? 'checked' : ''}><span>${_t('qzIntactLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw) => {
          [['#qz-b', 'balance'], ['#qz-y', 'years'], ['#qz-n', 'nisabVal']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_qz_v1', st); draw(); }; });
          const cb = el.querySelector('#qz-int'); if (cb) cb.onchange = () => { st.stayedIntact = !!cb.checked; _set('dheen_qz_v1', st); draw(); };
        },
        drawRes: (m) => {
          const r = _computeQazaZakat(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            ${r.rows.map(rw => `<div class="zk-res-row"><span>${_t('qzYrFmt', { y: rw.y })} (${_fmt(rw.base)})</span><strong>${rw.below ? _t('zBelowNisab') : _fmt(rw.due)}</strong></div>`).join('')}
            ${_fg([{ title: _t('qzTotalLbl'), mode: 'single', value: _fmt(r.totalDue) }])}`;
        }
      });
    }

    if (sec === 'zakatElig') {
      const st = { rel: 'stranger', netSurplus: '', silverRate: '', yearNeed: '', yearIncome: '', ..._get('dheen_ze_v1', {}) };
      const rels = [['stranger', 'zeRelStranger'], ['sibling', 'zeRelSibling'], ['parent', 'zeRelParent'], ['child', 'zeRelChild'], ['spouse_to_husband', 'zeRelWifeToHusb'], ['husband_to_wife', 'zeRelHusbToWife'], ['hashim', 'zeRelHashim'], ['muttalib', 'zeRelMuttalib']];
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxEligT', introT: 'zeIntroT', introB: 'zeIntroB', rulesKey: 'zeRules', rulesPerMadhab: true,
        calcHtml: (m) => `<div class="zk-group">
          <div class="zk-field"><label>${_t('zeRelLbl')}</label><select id="ze-rel" class="zk-input">${rels.map(([v, k]) => `<option value="${v}" ${st.rel === v ? 'selected' : ''}>${_t(k)}</option>`).join('')}</select></div>
          ${m === 'hanafi' ? `<div class="zk-field"><label>${_t('zeSurplusLbl')}</label><input type="number" step="any" min="0" id="ze-sur" class="zk-input" value="${_esc(st.netSurplus)}"></div>
          <div class="zk-field"><label>${_t('udSilverLbl')}</label><input type="number" step="any" min="0" id="ze-sr" class="zk-input" value="${_esc(st.silverRate)}"></div>`
          : `<div class="zk-field"><label>${_t('zeNeedLbl')}</label><input type="number" step="any" min="0" id="ze-nd" class="zk-input" value="${_esc(st.yearNeed)}"></div>
          <div class="zk-field"><label>${_t('zeIncLbl')}</label><input type="number" step="any" min="0" id="ze-in" class="zk-input" value="${_esc(st.yearIncome)}"></div>`}
        </div>`,
        bindCalc: (el, draw) => {
          const rs = el.querySelector('#ze-rel'); if (rs) rs.onchange = () => { st.rel = rs.value; _set('dheen_ze_v1', st); draw(); };
          [['#ze-sur', 'netSurplus'], ['#ze-sr', 'silverRate'], ['#ze-nd', 'yearNeed'], ['#ze-in', 'yearIncome']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_ze_v1', st); draw(); }; });
        },
        drawRes: (m, suf) => {
          const r = _computeZakatElig(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('zeResultLbl')}</span><strong style="color:${r.eligible ? '#6ee7b7' : '#fecdd3'};">${_t(r.eligible ? 'zeYes' : 'zeNo')}</strong></div>
            ${r.barredRel ? `<div class="zk-hint" style="color:#fecdd3;">${_t('zeBarredRelNote_' + suf)}</div>` : ''}
            <div class="zk-hint">${_t('zeMinRecipFmt', { n: r.minRecipients })}</div>`;
        }
      });
    }

    if (sec === 'khultah') {
      const st = { assetType: 'cash', partner1: '', partner2: '', nisab: '', bothMuslim: true, ..._get('dheen_kh_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxKhultahT', introT: 'khzIntroT', introB: 'khzIntroB', rulesKey: 'khzRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('khzAssetLbl')}</label>${_pillSeg('data-khat', [['cash', _t('khzCash')], ['trade', _t('khzTrade')], ['crop', _t('khzCrop')], ['livestock', _t('khzLive')]], st.assetType)}</div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('khzP1')}</label><input type="number" step="any" min="0" id="khz-1" class="zk-input" value="${_esc(st.partner1)}"></div>
            <div class="zk-field"><label>${_t('khzP2')}</label><input type="number" step="any" min="0" id="khz-2" class="zk-input" value="${_esc(st.partner2)}"></div>
          </div>
          <div class="zk-field"><label>${_t('qzNisLbl')}</label><input type="number" step="any" min="0" id="khz-n" class="zk-input" value="${_esc(st.nisab)}"></div>
          <label class="zk-check-row"><input type="checkbox" id="khz-m" ${st.bothMuslim ? 'checked' : ''}><span>${_t('khzBothMuslim')}</span></label>
        </div>`,
        bindCalc: (el, draw, rer) => {
          el.querySelectorAll('[data-khat]').forEach(b => b.onclick = () => { st.assetType = b.dataset.khat; _set('dheen_kh_v1', st); rer(); });
          [['#khz-1', 'partner1'], ['#khz-2', 'partner2'], ['#khz-n', 'nisab']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_kh_v1', st); draw(); }; });
          const cb = el.querySelector('#khz-m'); if (cb) cb.onchange = () => { st.bothMuslim = !!cb.checked; _set('dheen_kh_v1', st); draw(); };
        },
        drawRes: (m) => {
          const r = _computeKhultah(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('khzModeLbl')}</span><strong>${_t(r.combinedApplies ? 'khzCombined' : 'khzSeparate')}</strong></div>
            <div class="zk-res-row"><span>${_t('khzP1')}</span><strong>${r.dueP1 ? _fmt(r.share1Due) : '0'}</strong></div>
            <div class="zk-res-row"><span>${_t('khzP2')}</span><strong>${r.dueP2 ? _fmt(r.share2Due) : '0'}</strong></div>`;
        }
      });
    }

    if (sec === 'qazaSalah') {
      const st = { days: 30, haydDays: 0, ..._get('dheen_qs_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxQazaSalahT', introT: 'qsIntroT', introB: 'qsIntroB', rulesKey: 'qsRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('qsDaysLbl')}</label><input type="number" min="0" max="36500" id="qs-d" class="zk-input" value="${st.days}"></div>
          <div class="zk-field"><label>${_t('qsHaydLbl')}</label><input type="number" min="0" max="20000" id="qs-h" class="zk-input" value="${st.haydDays}"></div>
        </div>`,
        bindCalc: (el, draw) => {
          [['#qs-d', 'days'], ['#qs-h', 'haydDays']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_qs_v1', st); draw(); }; });
        },
        drawRes: (m, suf) => {
          const r = _computeQazaSalah(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('qsPerDayLbl')}</span><strong>${r.perDay}</strong></div>
            <div class="zk-res-row"><span>${_t('qsTotalLbl')}</span><span class="zk-res-big">${_fmt(r.totalPrayers, 0)}</span></div>
            <div class="zk-hint" style="color:${r.deceasedFidyahValid ? '#fde047' : '#fecdd3'};">${_t('qsDecFid_' + suf, { kg: _fmt(r.fidyahKg, 2) })}</div>`;
        }
      });
    }

    if (sec === 'haydRef') {
      const st = { kind: 'hayd', hours: 72, gapDays: 15, ..._get('dheen_hr_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxHaydT', introT: 'hrIntroT', introB: 'hrIntroB', rulesKey: 'hrRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('hrKindLbl')}</label>${_pillSeg('data-hrk', [['hayd', _t('hrHayd')], ['nifas', _t('hrNifas')]], st.kind)}</div>
          <div class="zk-field"><label>${_t('hrHoursLbl')}</label><input type="number" step="1" min="0" max="2400" id="hr-h" class="zk-input" value="${st.hours}"></div>
          ${st.kind === 'hayd' ? `<div class="zk-field"><label>${_t('hrGapLbl')}</label><input type="number" step="1" min="0" max="365" id="hr-g" class="zk-input" value="${st.gapDays}"></div>` : ''}
        </div>`,
        bindCalc: (el, draw, rer) => {
          el.querySelectorAll('[data-hrk]').forEach(b => b.onclick = () => { st.kind = b.dataset.hrk; _set('dheen_hr_v1', st); rer(); });
          [['#hr-h', 'hours'], ['#hr-g', 'gapDays']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_hr_v1', st); draw(); }; });
        },
        drawRes: (m, suf) => {
          const r = _computeHaydCheck(st, m);
          const lbl = r.kind === 'nifas'
            ? (r.isIstihadah ? _t('hrNifasOver', { d: r.maxNifasD, ex: _fmt(r.excessDays, 1) }) : _t('hrNifasOk', { d: r.maxNifasD }))
            : (r.status === 'hayd' ? _t('hrHaydOk') : _t('hrIstihadah'));
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('zeResultLbl')}</span><strong>${lbl}</strong></div>
            <div class="zk-hint">${_t('hrWudu_' + (r.wuduPerFard ? 'yes' : 'ma'))}</div>
            ${m === 'shafii' ? `<div class="zk-hint" style="color:#fde047;">${_t('hrShafii4Cats')}</div>` : ''}`;
        }
      });
    }

    if (sec === 'mahrIddah') {
      const st = { caseType: 'divorce', silverRate: '', goldRate: '', ..._get('dheen_mi_v1', {}) };
      const cases = [['divorce', 'miCaseDiv'], ['widow', 'miCaseWidow'], ['pregnant', 'miCasePreg'], ['khul', 'miCaseKhul'], ['precons', 'miCasePre'], ['khalwah', 'miCaseKhalwah']];
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxMahrT', introT: 'miIntroT', introB: 'miIntroB', rulesKey: 'miRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('miCaseLbl')}</label><select id="mi-c" class="zk-input">${cases.map(([v, k]) => `<option value="${v}" ${st.caseType === v ? 'selected' : ''}>${_t(k)}</option>`).join('')}</select></div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('udSilverLbl')}</label><input type="number" step="any" min="0" id="mi-sr" class="zk-input" value="${_esc(st.silverRate)}"></div>
            <div class="zk-field"><label>${_t('miGoldLbl')}</label><input type="number" step="any" min="0" id="mi-gr" class="zk-input" value="${_esc(st.goldRate)}"></div>
          </div>
        </div>`,
        bindCalc: (el, draw) => {
          const cs = el.querySelector('#mi-c'); if (cs) cs.onchange = () => { st.caseType = cs.value; _set('dheen_mi_v1', st); draw(); };
          [['#mi-sr', 'silverRate'], ['#mi-gr', 'goldRate']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_mi_v1', st); draw(); }; });
        },
        drawRes: (m) => {
          const r = _computeMahrIddah(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('miMinLbl')}</span><strong>${r.minSilverG > 0 ? `${r.minSilverG} g Ag${r.minVal > 0 ? ` (${_fmt(r.minVal)})` : ''}` : _t('miNoMin')}</strong></div>
            <div class="zk-res-row"><span>${_t('miFatimiLbl')}</span><strong>${r.fatimiG} g Ag${r.fatimiVal > 0 ? ` (${_fmt(r.fatimiVal)})` : ''}</strong></div>
            ${_fg([{ title: _t('miIddahLbl'), mode: 'single', value: _t(r.iddahKey) }])}`;
        }
      });
    }

    if (sec === 'nafaqah') {
      const st = { tier: 'mid', muddKg: 0.675, grainPrice: '', nashizah: false, ..._get('dheen_nf_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxNafaqahT', introT: 'nfIntroT', introB: 'nfIntroB', rulesKey: 'nfRules', rulesPerMadhab: true,
        calcHtml: (m) => `<div class="zk-group">
          <div class="zk-field"><label>${_t('nfTierLbl')}</label>${_pillSeg('data-nft', [['rich', _t('nfRich')], ['mid', _t('nfMid')], ['poor', _t('nfPoor')]], st.tier)}</div>
          ${m === 'shafii' ? `<div class="zk-grid-2">
            <div class="zk-field"><label>${_t('fidMuddKg')}</label><input type="number" step="0.01" min="0.6" max="0.9" id="nf-m" class="zk-input" value="${st.muddKg}"></div>
            <div class="zk-field"><label>${_t('fidGrainPrice')}</label><input type="number" step="any" min="0" id="nf-p" class="zk-input" value="${_esc(st.grainPrice)}"></div>
          </div>` : ''}
          <label class="zk-check-row"><input type="checkbox" id="nf-nash" ${st.nashizah ? 'checked' : ''}><span>${_t('nfNashLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw, rer) => {
          el.querySelectorAll('[data-nft]').forEach(b => b.onclick = () => { st.tier = b.dataset.nft; _set('dheen_nf_v1', st); rer(); });
          [['#nf-m', 'muddKg'], ['#nf-p', 'grainPrice']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_nf_v1', st); draw(); }; });
          const cb = el.querySelector('#nf-nash'); if (cb) cb.onchange = () => { st.nashizah = !!cb.checked; _set('dheen_nf_v1', st); draw(); };
        },
        drawRes: (m, suf) => {
          const r = _computeNafaqah(st, m);
          if (r.nashizah) return `<div class="zk-summary-head">${_mCap(m)}</div><div class="zk-res-row"><span>${_t('nfNashRes')}</span><strong>0</strong></div>`;
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            ${m === 'shafii' ? `<div class="zk-res-row"><span>${_t('nfDailyLbl')}</span><strong>${r.muddsPerDay} mudd (${_fmt(r.dayKg, 3)} kg)</strong></div>
            <div class="zk-res-row"><span>${_t('nfMonthlyLbl')}</span><strong>${_fmt(r.monthKg, 2)} kg${r.monthCost > 0 ? ` (${_fmt(r.monthCost)})` : ''}</strong></div>`
            : `<div class="zk-res-row"><span>${_t('nfUrfLbl')}</span></div>`}
            <div class="zk-hint">${_t(r.pastDebtStays ? 'nfDebtStays' : 'nfDebtHa')}</div>`;
        }
      });
    }

    if (sec === 'goldSwap') {
      const st = { oldG: 20, newG: 20, makingCharge: 5000, delayed: false, separateCash: false, ..._get('dheen_gs_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxGoldSwapT', introT: 'gsIntroT', introB: 'gsIntroB', rulesKey: 'gsRules', rulesPerMadhab: false,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('gsOldLbl')}</label><input type="number" step="0.01" min="0" id="gs-o" class="zk-input" value="${st.oldG}"></div>
            <div class="zk-field"><label>${_t('gsNewLbl')}</label><input type="number" step="0.01" min="0" id="gs-n" class="zk-input" value="${st.newG}"></div>
          </div>
          <div class="zk-field"><label>${_t('gsChargeLbl')}</label><input type="number" step="any" min="0" id="gs-c" class="zk-input" value="${st.makingCharge}"></div>
          <label class="zk-check-row"><input type="checkbox" id="gs-del" ${st.delayed ? 'checked' : ''}><span>${_t('gsDelayLbl')}</span></label>
          <label class="zk-check-row"><input type="checkbox" id="gs-sep" ${st.separateCash ? 'checked' : ''}><span>${_t('gsSepLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw) => {
          [['#gs-o', 'oldG'], ['#gs-n', 'newG'], ['#gs-c', 'makingCharge']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_gs_v1', st); draw(); }; });
          [['#gs-del', 'delayed'], ['#gs-sep', 'separateCash']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.onchange = () => { st[k] = !!x.checked; _set('dheen_gs_v1', st); draw(); }; });
        },
        drawRes: () => {
          const r = _computeGoldSwap(st);
          return `<div class="zk-summary-head">${_t('cxGoldSwapT')}</div>
            <div class="zk-res-row"><span>${_t('zeResultLbl')}</span><strong style="color:${r.halal ? '#6ee7b7' : '#fecdd3'};">${_t(r.halal ? 'gsHalal' : 'gsHaram')}</strong></div>
            <div class="zk-hint">${_t(r.reason)}</div>
            ${!r.halal ? _det(_t('gsMakhrajBtn'), _t('gsMakhrajBody'), true) : ''}`;
        }
      });
    }

    if (sec === 'ribaBiz') {
      const st = { interest: '', cap1: 60000, cap2: 40000, profitPct1: 50, netResult: 20000, ..._get('dheen_rb_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxRibaBizT', introT: 'rbIntroT', introB: 'rbIntroB', rulesKey: 'rbRules', rulesPerMadhab: false,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('rbInterestLbl')}</label><input type="number" step="any" min="0" id="rb-i" class="zk-input" value="${_esc(st.interest)}"></div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('rbCap1')}</label><input type="number" step="any" min="0" id="rb-c1" class="zk-input" value="${st.cap1}"></div>
            <div class="zk-field"><label>${_t('rbCap2')}</label><input type="number" step="any" min="0" id="rb-c2" class="zk-input" value="${st.cap2}"></div>
          </div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('rbProfPct1')}</label><input type="number" step="1" min="0" max="100" id="rb-p1" class="zk-input" value="${st.profitPct1}"></div>
            <div class="zk-field"><label>${_t('rbNetLbl')}</label><input type="number" step="any" id="rb-nr" class="zk-input" value="${st.netResult}"></div>
          </div>
        </div>`,
        bindCalc: (el, draw) => {
          [['#rb-i', 'interest'], ['#rb-c1', 'cap1'], ['#rb-c2', 'cap2'], ['#rb-p1', 'profitPct1'], ['#rb-nr', 'netResult']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_rb_v1', st); draw(); }; });
        },
        drawRes: () => {
          const r = _computeRibaBiz(st);
          const list = [];
          if (r.purify > 0) list.push({ title: _t('rbPurifyOut'), mode: 'single', value: _fmt(r.purify) });
          list.push({ title: _t('rbPartner1Out'), mode: 'single', value: _fmt(r.share1) });
          list.push({ title: _t('rbPartner2Out'), mode: 'single', value: _fmt(r.share2) });
          return `<div class="zk-summary-head">${_t(r.isProfit ? 'rbProfitMode' : 'rbLossMode')}</div>${_fg(list)}`;
        }
      });
    }

    if (sec === 'luqatah') {
      const st = { inHaram: false, trivial: false, val: '', silverRate: '', ..._get('dheen_lq_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxLuqatahT', introT: 'lqIntroT', introB: 'lqIntroB', rulesKey: 'lqRules', rulesPerMadhab: true,
        calcHtml: (m) => `<div class="zk-group">
          <label class="zk-check-row"><input type="checkbox" id="lq-h" ${st.inHaram ? 'checked' : ''}><span>${_t('lqHaramLbl')}</span></label>
          <label class="zk-check-row"><input type="checkbox" id="lq-t" ${st.trivial ? 'checked' : ''}><span>${_t('lqTrivialLbl')}</span></label>
          ${m === 'hanafi' ? `<div class="zk-grid-2">
            <div class="zk-field"><label>${_t('lqValLbl')}</label><input type="number" step="any" min="0" id="lq-v" class="zk-input" value="${_esc(st.val)}"></div>
            <div class="zk-field"><label>${_t('udSilverLbl')}</label><input type="number" step="any" min="0" id="lq-sr" class="zk-input" value="${_esc(st.silverRate)}"></div>
          </div>` : ''}
        </div>`,
        bindCalc: (el, draw) => {
          [['#lq-h', 'inHaram'], ['#lq-t', 'trivial']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.onchange = () => { st[k] = !!x.checked; _set('dheen_lq_v1', st); draw(); }; });
          [['#lq-v', 'val'], ['#lq-sr', 'silverRate']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_lq_v1', st); draw(); }; });
        },
        drawRes: (m) => {
          const r = _computeLuqatah(st, m);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('lqAnnounceLbl')}</span><strong>${_t('lqAnn_' + r.announce)}</strong></div>
            <div class="zk-res-row"><span>${_t('lqHawlLbl')}</span><strong>${_t('lqHawl_' + r.hawlStart)}</strong></div>`;
        }
      });
    }

    if (sec === 'wasiyyah') {
      const st = { estate: 1200000, w1: 300000, w2: 300000, marketVal: 0, soldVal: 0, toHeir: false, ..._get('dheen_ws_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxWasiyyahT', introT: 'wsIntroT', introB: 'wsIntroB', rulesKey: 'wsRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('wsEstateLbl')}</label><input type="number" step="any" min="0" id="ws-e" class="zk-input" value="${st.estate}"></div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('wsW1Lbl')}</label><input type="number" step="any" min="0" id="ws-1" class="zk-input" value="${st.w1}"></div>
            <div class="zk-field"><label>${_t('wsW2Lbl')}</label><input type="number" step="any" min="0" id="ws-2" class="zk-input" value="${st.w2}"></div>
          </div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('wsMktLbl')}</label><input type="number" step="any" min="0" id="ws-mv" class="zk-input" value="${st.marketVal}"></div>
            <div class="zk-field"><label>${_t('wsSoldLbl')}</label><input type="number" step="any" min="0" id="ws-sv" class="zk-input" value="${st.soldVal}"></div>
          </div>
          <label class="zk-check-row"><input type="checkbox" id="ws-hr" ${st.toHeir ? 'checked' : ''}><span>${_t('wsToHeirLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw) => {
          [['#ws-e', 'estate'], ['#ws-1', 'w1'], ['#ws-2', 'w2'], ['#ws-mv', 'marketVal'], ['#ws-sv', 'soldVal']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_ws_v1', st); draw(); }; });
          const cb = el.querySelector('#ws-hr'); if (cb) cb.onchange = () => { st.toHeir = !!cb.checked; _set('dheen_ws_v1', st); draw(); };
        },
        drawRes: () => {
          const r = _computeWasiyyah(st);
          const list = [
            { title: _t('wsW1Lbl'), mode: 'single', value: _fmt(r.p1) },
            { title: _t('wsW2Lbl'), mode: 'single', value: _fmt(r.p2) }
          ];
          if (r.muhabat > 0) list.push({ title: _t('wsMuhabatOut'), mode: 'single', value: _fmt(r.pMuh) });
          list.push({ title: _t('wsRemLbl'), mode: 'single', value: _fmt(r.remEstate) });
          return `<div class="zk-summary-head">${_t('wsCapLbl')}: ${_fmt(r.thirdCap)}${r.scaled ? ' (Pro-Rata)' : ''}</div>${r.heirBlocked ? `<div class="zk-hint" style="color:#fecdd3;">${_t('wsHeirWarn')}</div>` : ''}${_fg(list)}`;
        }
      });
    }

    if (sec === 'diyah') {
      const st = { organPct: 100, isFemale: false, intentional: false, goldRate: '', silverRate: '', ..._get('dheen_dy_v1', {}) };
      const organs = [[100, 'dyOrgLife'], [50, 'dyOrgOne'], [10, 'dyOrgFinger'], [5, 'dyOrgTooth'], [5, 'dyOrgMudihah']];
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxDiyahT', introT: 'dyIntroT', introB: 'dyIntroB', rulesKey: 'dyRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('dyOrgLbl')}</label><select id="dy-o" class="zk-input">${organs.map(([v, k], i) => `<option value="${v}" ${Number(st.organPct) === v && (i < 3 || v !== 5) ? 'selected' : ''}>${_t(k)} (${v}%)</option>`).join('')}</select></div>
          <label class="zk-check-row"><input type="checkbox" id="dy-fem" ${st.isFemale ? 'checked' : ''}><span>${_t('dyFemLbl')}</span></label>
          <label class="zk-check-row"><input type="checkbox" id="dy-int" ${st.intentional ? 'checked' : ''}><span>${_t('dyIntLbl')}</span></label>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('miGoldLbl')}</label><input type="number" step="any" min="0" id="dy-gr" class="zk-input" value="${_esc(st.goldRate)}"></div>
            <div class="zk-field"><label>${_t('udSilverLbl')}</label><input type="number" step="any" min="0" id="dy-sr" class="zk-input" value="${_esc(st.silverRate)}"></div>
          </div>
        </div>`,
        bindCalc: (el, draw) => {
          const os = el.querySelector('#dy-o'); if (os) os.onchange = () => { st.organPct = Number(os.value); _set('dheen_dy_v1', st); draw(); };
          [['#dy-fem', 'isFemale'], ['#dy-int', 'intentional']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.onchange = () => { st[k] = !!x.checked; _set('dheen_dy_v1', st); draw(); }; });
          [['#dy-gr', 'goldRate'], ['#dy-sr', 'silverRate']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_dy_v1', st); draw(); }; });
        },
        drawRes: (m) => {
          const r = _computeDiyah(st, m);
          const list = [
            { title: _t('dyCamelsLbl'), mode: 'single', value: `${_fmt(r.camels, 1)}` },
            { title: _t('dyGoldLbl'), mode: 'single', value: `${_fmt(r.goldG, 1)} g${r.goldVal > 0 ? ` (${_fmt(r.goldVal)})` : ''}` },
            { title: _t('dySilverLbl'), mode: 'single', value: `${_fmt(r.silverG, 1)} g${r.silverVal > 0 ? ` (${_fmt(r.silverVal)})` : ''}` }
          ];
          if (r.qatlFasts > 0) list.push({ title: _t('kaffC_qatl'), mode: 'single', value: _t('fgFast60Consec', { d: 60 }), notes: [{ text: _t('kaffQatlNoFeedNote'), warn: true }] });
          return `<div class="zk-summary-head">${_mCap(m)} • ${_fmt(r.effPct, 1)}%</div>${_fg(list)}`;
        }
      });
    }

    if (sec === 'waterUnits') {
      const st = { lenCm: 60, widCm: 60, htCm: 60, changed: false, uVal: 1, uKind: 'sa_g', ..._get('dheen_wu_v1', {}) };
      const allUnits = Object.keys(_UNIT_GRAMS).concat(Object.keys(_UNIT_KM));
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxWaterT', introT: 'wpIntroT', introB: 'wpIntroB', rulesKey: 'wpRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_t('wpLenLbl')}</label><input type="number" step="any" min="0" id="wp-l" class="zk-input" value="${st.lenCm}"></div>
            <div class="zk-field"><label>${_t('wpWidLbl')}</label><input type="number" step="any" min="0" id="wp-w" class="zk-input" value="${st.widCm}"></div>
          </div>
          <div class="zk-field"><label>${_t('wpHtLbl')}</label><input type="number" step="any" min="0" id="wp-h" class="zk-input" value="${st.htCm}"></div>
          <label class="zk-check-row"><input type="checkbox" id="wp-ch" ${st.changed ? 'checked' : ''}><span>${_t('wpChangedLbl')}</span></label>
        </div>
        <div class="zk-group" style="margin-top:8px;">
          <h4 class="zk-group-title">${_t('wuConvTitle')}</h4>
          <div class="zk-grid-2">
            <input type="number" step="any" min="0" id="wu-v" class="zk-input" value="${st.uVal}">
            <select id="wu-k" class="zk-input">${allUnits.map(u => `<option value="${u}" ${st.uKind === u ? 'selected' : ''}>${_t('wu_' + u)}</option>`).join('')}</select>
          </div>
        </div>`,
        bindCalc: (el, draw) => {
          [['#wp-l', 'lenCm'], ['#wp-w', 'widCm'], ['#wp-h', 'htCm'], ['#wu-v', 'uVal']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_wu_v1', st); draw(); }; });
          const cb = el.querySelector('#wp-ch'); if (cb) cb.onchange = () => { st.changed = !!cb.checked; _set('dheen_wu_v1', st); draw(); };
          const uk = el.querySelector('#wu-k'); if (uk) uk.onchange = () => { st.uKind = uk.value; _set('dheen_wu_v1', st); draw(); };
        },
        drawRes: (m) => {
          const r = _computeWaterPurity(st, m);
          const v = Math.max(0, Number(st.uVal) || 0);
          const convOut = _UNIT_GRAMS[st.uKind] ? `${_fmt(v * _UNIT_GRAMS[st.uKind], 2)} g (${_fmt(v * _UNIT_GRAMS[st.uKind] / 1000, 3)} kg)` : `${_fmt(v * (_UNIT_KM[st.uKind] || 0), 3)} km`;
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('wpVolLbl')}</span><strong>${_fmt(r.liters, 1)} L • ${_fmt(r.areaSqFt, 1)} sq ft</strong></div>
            <div class="zk-res-row"><span>${_t('zeResultLbl')}</span><strong style="color:${r.pure ? '#6ee7b7' : '#fecdd3'};">${_t(r.reason)}</strong></div>
            <div class="zk-summary-divider"></div>
            <div class="zk-res-row"><span>${_t('wu_' + st.uKind)} × ${v}</span><strong>${convOut}</strong></div>`;
        }
      });
    }

    if (sec === 'highLat') {
      const st = { amt: 100000, ..._get('dheen_hl_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxHighLatT', introT: 'hlIntroT', introB: 'hlIntroB', rulesKey: 'hlRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('hlAmtLbl')}</label><input type="number" step="any" min="0" id="hl-a" class="zk-input" value="${st.amt}"></div>
        </div>`,
        bindCalc: (el, draw) => { const x = el.querySelector('#hl-a'); if (x) x.oninput = () => { st.amt = x.value; _set('dheen_hl_v1', st); draw(); }; },
        drawRes: (m, suf) => {
          const a = Math.max(0, Number(st.amt) || 0);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>Hijri (354 d) • 2.5%</span><strong>${_fmt(a * 0.025)}</strong></div>
            <div class="zk-res-row"><span>Solar (365 d) • 2.577%</span><strong>${_fmt(a * 0.02577)}</strong></div>
            <div class="zk-res-row"><span>Leap (366 d) • 2.582%</span><strong>${_fmt(a * 0.02582)}</strong></div>
            <div class="zk-summary-divider"></div>
            <div class="zk-res-row"><span>${_t('hlAsrLbl')}</span><strong>${_t(m === 'hanafi' ? 'hlAsr2x' : 'hlAsr1x')}</strong></div>
            <div class="zk-hint">${_t('hlPolar_' + suf)}</div>`;
        }
      });
    }

    if (sec === 'nadhrHunt') {
      const st = { topic: 'treeBig', ..._get('dheen_nh_v1', {}) };
      const topics = [['treeBig', 'nhTreeBig'], ['treeSmall', 'nhTreeSmall'], ['huntDove', 'nhHuntDove'], ['huntDeer', 'nhHuntDeer'], ['badalWoman', 'nhBadalWoman'], ['badalNoHajj', 'nhBadalNoHajj']];
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxNadhrT', introT: 'nhIntroT', introB: 'nhIntroB', rulesKey: 'nhRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group"><div class="zk-field"><label>${_t('nhPickLbl')}</label><select id="nh-t" class="zk-input">${topics.map(([v, k]) => `<option value="${v}" ${st.topic === v ? 'selected' : ''}>${_t(k)}</option>`).join('')}</select></div></div>`,
        bindCalc: (el, draw) => { const s = el.querySelector('#nh-t'); if (s) s.onchange = () => { st.topic = s.value; _set('dheen_nh_v1', st); draw(); }; },
        drawRes: (m, suf) => `<div class="zk-summary-head">${_mCap(m)}</div><div class="zk-res-row"><span>${_t('nhAns_' + st.topic + '_' + suf)}</span></div>`
      });
    }

    if (sec === 'rada') {
      const st = { ageMonths: 18, sessions: 3, ..._get('dheen_rd_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxRadaT', introT: 'rdIntroT', introB: 'rdIntroB', rulesKey: 'rdRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('rdAgeLbl')}</label><input type="number" step="1" min="0" max="60" id="rd-a" class="zk-input" value="${st.ageMonths}"></div>
          <div class="zk-field"><label>${_t('rdSessLbl')}</label><input type="number" step="1" min="0" max="20" id="rd-s" class="zk-input" value="${st.sessions}"></div>
        </div>`,
        bindCalc: (el, draw) => {
          [['#rd-a', 'ageMonths'], ['#rd-s', 'sessions']].forEach(([i, k]) => { const x = el.querySelector(i); if (x) x.oninput = () => { st[k] = x.value; _set('dheen_rd_v1', st); draw(); }; });
        },
        drawRes: (m) => {
          const r = _computeRada(st, m);
          return `<div class="zk-summary-head">${_mCap(m)} • ≤${r.maxMo} mo, ≥${r.minSess}×</div>
            <div class="zk-res-row"><span>${_t('zeResultLbl')}</span><strong style="color:${r.mahram ? '#6ee7b7' : '#fde047'};">${_t(r.mahram ? 'rdMahramYes' : 'rdMahramNo')}</strong></div>`;
        }
      });
    }

    if (sec === 'talaq') {
      const st = { prevCount: 0, pronounced: 3, insane: false, ..._get('dheen_tq_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxTalaqT', introT: 'tqIntroT', introB: 'tqIntroB', rulesKey: 'tqRules', rulesPerMadhab: true,
        calcHtml: () => `<div class="zk-group">
          <div class="zk-field"><label>${_t('tqPrevLbl')}</label>${_pillSeg('data-tqp', [['0', '0'], ['1', '1'], ['2', '2']], st.prevCount)}</div>
          <div class="zk-field"><label>${_t('tqPronLbl')}</label>${_pillSeg('data-tqn', [['1', '1'], ['2', '2'], ['3', '3']], st.pronounced)}</div>
          <label class="zk-check-row"><input type="checkbox" id="tq-ins" ${st.insane ? 'checked' : ''}><span>${_t('tqInsaneLbl')}</span></label>
        </div>`,
        bindCalc: (el, draw, rer) => {
          el.querySelectorAll('[data-tqp]').forEach(b => b.onclick = () => { st.prevCount = Number(b.dataset.tqp); _set('dheen_tq_v1', st); rer(); });
          el.querySelectorAll('[data-tqn]').forEach(b => b.onclick = () => { st.pronounced = Number(b.dataset.tqn); _set('dheen_tq_v1', st); rer(); });
          const cb = el.querySelector('#tq-ins'); if (cb) cb.onchange = () => { st.insane = !!cb.checked; _set('dheen_tq_v1', st); draw(); };
        },
        drawRes: (m) => {
          const r = _computeTalaq(st);
          return `<div class="zk-summary-head">${_mCap(m)}</div>
            <div class="zk-res-row"><span>${_t('tqTotalLbl')}</span><span class="zk-res-big">${r.total} / 3</span></div>
            <div class="zk-hint" style="color:${r.total >= 3 ? '#fecdd3' : '#fde047'};">${_t(r.status)}</div>
            <div class="zk-hint">${_t('tqConsensusNote')}</div>`;
        }
      });
    }

    if (sec === 'modernFiqh') {
      const topics = ['mfCrypto', 'mfSgb', 'mfBnpl', 'mfIp', 'mfInflation', 'mfBrainDeath'];
      const st = { topic: 'mfCrypto', ..._get('dheen_mf_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxModernT', introT: 'mfIntroT', introB: 'mfIntroB',
        pickHtml: () => `<div class="zk-list">${topics.map(k => _pick(k, st.topic === k, _t(k + 'T'), '', 'data-mfk')).join('')}</div>`,
        bindPick: (el, rer) => el.querySelectorAll('[data-mfk]').forEach(b => b.onclick = () => { st.topic = b.dataset.mfk; _set('dheen_mf_v1', st); rer(); }),
        calcHtml: () => `<div class="zk-group"><div style="font-weight:800;">${_t(st.topic + 'T')}</div><div class="zk-who-body" style="white-space:pre-line;margin-top:6px;">${_t(st.topic + 'B_' + _suf())}</div></div>`,
        drawRes: () => `<div class="zk-summary-head">${_mCap()}</div><div class="zk-hint">${_t('mfSrcNote')}</div>`
      });
    }

    if (sec === 'futureFiqh') {
      const topics = ['fuCyborg', 'fuAiRobot', 'fuHydro', 'fuLabMeat', 'fuCloning'];
      const st = { topic: 'fuHydro', cropKind: 'staple', kg: 700, ..._get('dheen_fu_v1', {}) };
      return _simpleTool(scrEl, ftrEl, step, onBackMenu, onSetStep, {
        titleKey: 'cxFutureT', introT: 'fuIntroT', introB: 'fuIntroB',
        pickHtml: () => `<div class="zk-list">${topics.map(k => _pick(k, st.topic === k, _t(k + 'T'), '', 'data-fuk')).join('')}</div>`,
        bindPick: (el, rer) => el.querySelectorAll('[data-fuk]').forEach(b => b.onclick = () => { st.topic = b.dataset.fuk; _set('dheen_fu_v1', st); rer(); }),
        calcHtml: () => {
          const hydroCalc = st.topic === 'fuHydro' ? `<div class="zk-grid-2" style="margin-top:8px;">
            <div class="zk-field"><label>${_t('fuCropKindLbl')}</label>${_pillSeg('data-fuck', [['staple', _t('fuStaple')], ['veg', _t('fuVeg')]], st.cropKind)}</div>
            <div class="zk-field"><label>${_t('fuKgLbl')}</label><input type="number" step="any" min="0" id="fu-kg" class="zk-input" value="${st.kg}"></div>
          </div>` : '';
          return `<div class="zk-group"><div style="font-weight:800;">${_t(st.topic + 'T')}</div><div class="zk-who-body" style="white-space:pre-line;margin-top:6px;">${_t(st.topic + 'B_' + _suf())}</div>${hydroCalc}</div>`;
        },
        bindCalc: (el, draw, rer) => {
          el.querySelectorAll('[data-fuck]').forEach(b => b.onclick = () => { st.cropKind = b.dataset.fuck; _set('dheen_fu_v1', st); rer(); });
          const kg = el.querySelector('#fu-kg'); if (kg) kg.oninput = () => { st.kg = kg.value; _set('dheen_fu_v1', st); draw(); };
        },
        drawRes: (m) => {
          if (st.topic === 'fuHydro') {
            const r = _computeHydroUshr(st, m);
            return `<div class="zk-summary-head">${_mCap(m)} • ${_t('fuHydroT')}</div>
              <div class="zk-res-row"><span>${_t(r.reason)}</span><span class="zk-res-big">${_fmt(r.dueKg, 2)} kg</span></div>`;
          }
          return `<div class="zk-summary-head">${_mCap(m)}</div><div class="zk-hint">${_t('fuSrcNote')}</div>`;
        }
      });
    }
  };
})();
