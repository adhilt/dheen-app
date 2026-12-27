// === DHEEN ISLAMIC TOOLS & 8-MODULE STANDALONE CALCULATOR SUITE (Live-Linked to getFiqhMadhab()) ===
(function () {
  'use strict';

  function _itT(key, vars) {
    const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
    const tbl = window._ISLAMIC_TOOLS_I18N || {};
    let s = (tbl[lang] && tbl[lang][key]) || (tbl.en && tbl.en[key]) || (tbl.ml && tbl.ml[key]) || key;
    if (vars && typeof vars === 'object') {
      for (const [k, v] of Object.entries(vars)) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(v));
    }
    return s;
  }
  window._itT = _itT;

  function _madhab() {
    if (typeof getFiqhMadhab === 'function') return getFiqhMadhab();
    return localStorage.getItem('dheen_fiqh_madhab') || 'shafii';
  }
  function _madhabCap(m) {
    const id = m || _madhab();
    if (typeof txExt === 'function') {
      return txExt(id === 'hanafi' ? 'madhabHanafi' : id === 'maliki' ? 'madhabMaliki' : id === 'hanbali' ? 'madhabHanbali' : 'madhabShafii');
    }
    return id === 'hanafi' ? 'Hanafi' : id === 'maliki' ? 'Maliki' : id === 'hanbali' ? 'Hanbali' : "Shafi'i";
  }
  function _todayYmd() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function _ymdCompactToIso(s) {
    const t = String(s || '');
    if (/^\d{8}$/.test(t)) return `${t.slice(0, 4)}-${t.slice(4, 6)}-${t.slice(6, 8)}`;
    return t;
  }
  function _daysBetweenIso(a, b) {
    if (!a || !b) return 0;
    const da = new Date(a + 'T00:00:00Z').getTime();
    const db = new Date(b + 'T00:00:00Z').getTime();
    if (!isFinite(da) || !isFinite(db)) return 0;
    return Math.round((db - da) / 86400000);
  }
  function _fmtNum(n, d) {
    return (Number(n) || 0).toLocaleString(undefined, { maximumFractionDigits: d === undefined ? 2 : d });
  }
  function _esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function _getJson(key, fb) {
    try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fb : v; } catch (e) { return fb; }
  }
  function _setJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  const _CHK_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  function _pickRowHtml(id, on, title, desc, attrName) {
    const attr = attrName || 'data-cmpick';
    return `<button type="button" class="zk-pick-row ${on ? 'is-on' : ''}" ${attr}="${id}" aria-pressed="${on}">
      <span class="zk-pick-copy">
        <span class="zk-pick-title">${title}</span>
        ${desc ? `<span class="zk-pick-desc">${desc}</span>` : ''}
      </span>
      <span class="zk-chk" aria-hidden="true">${on ? _CHK_SVG : ''}</span>
    </button>`;
  }

  function _bindPickList(container, attrName, selMap, onChange, singleSelect) {
    container.querySelectorAll(`[${attrName}]`).forEach(row => {
      row.onclick = () => {
        const id = row.getAttribute(attrName);
        if (singleSelect) {
          Object.keys(selMap).forEach(k => delete selMap[k]);
          selMap[id] = true;
          container.querySelectorAll(`[${attrName}]`).forEach(r => {
            const on = r.getAttribute(attrName) === id;
            r.classList.toggle('is-on', on);
            r.setAttribute('aria-pressed', String(on));
            const chk = r.querySelector('.zk-chk');
            if (chk) chk.innerHTML = on ? _CHK_SVG : '';
          });
        } else {
          const next = !selMap[id];
          if (next) selMap[id] = true; else delete selMap[id];
          row.classList.toggle('is-on', next);
          row.setAttribute('aria-pressed', String(next));
          const chk = row.querySelector('.zk-chk');
          if (chk) chk.innerHTML = next ? _CHK_SVG : '';
        }
        onChange();
      };
    });
  }

  // === OCCASION HELPERS (15-LANG) ===
  window._getTakbirTashriqText = function (madhab) {
    const m = madhab || _madhab();
    const detailKey = m === 'hanafi' ? 'takbirHanafi' : m === 'maliki' ? 'takbirMaliki' : m === 'hanbali' ? 'takbirHanbali' : 'takbirShafii';
    return { badge: _itT('takbirBadge'), title: _itT('takbirTitle'), detail: _itT(detailKey), win: _itT(m === 'maliki' ? 'takbirWinSubh' : 'takbirWinAsr') };
  };
  window._getYawmAlShakkText = function (madhab) {
    const m = madhab || _madhab();
    const detailKey = m === 'hanafi' ? 'shakkHanafi' : m === 'maliki' ? 'shakkMaliki' : m === 'hanbali' ? 'shakkHanbali' : 'shakkShafii';
    return { badge: _itT('shakkBadge'), title: _itT('shakkTitle'), detail: _itT(detailKey), win: _itT('shakkWin') };
  };

  // === AUTO-SILENT DURING SALAH & OEM BATTERY PROTECTION CARDS ===
  window._renderAutoSilentAndBatteryCards = function () {
    const hasDndApi = !!(window.NativeNotif && typeof window.NativeNotif.hasDndPermission === 'function');
    const asOn = localStorage.getItem('dheen_auto_silent') === 'true';
    const asMins = Math.max(5, Math.min(60, parseInt(localStorage.getItem('dheen_auto_silent_min') || '15', 10) || 15));
    const batOk = (!window.NativeNotif || typeof window.NativeNotif.isIgnoringBatteryOptimizations !== 'function') ? true : !!window.NativeNotif.isIgnoringBatteryOptimizations();
    const hasBatApi = !!(window.NativeNotif && typeof window.NativeNotif.openAccessSettings === 'function');
    return `
      <div class="am-extra-card" dir="ltr">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:0.86rem;font-weight:800;color:var(--text-primary);">${_itT('autoSilentTitle')}</span>
          ${hasDndApi ? `<label class="tracker-switch" aria-label="Auto Silent"><input type="checkbox" id="am-autosilent-toggle" ${asOn ? 'checked' : ''} /><span class="tracker-switch-slider"></span></label>` : ''}
        </div>
        <div style="font-size:0.71rem;line-height:1.35;color:var(--text-secondary);">${hasDndApi ? _itT('autoSilentDesc') : _itT('autoSilentIosNote')}</div>
        ${hasDndApi ? `<div class="am-pill-row" id="am-autosilent-opts" style="${asOn ? '' : 'opacity:0.45;pointer-events:none;'}">
          ${[10, 15, 20, 30].map(m => `<button type="button" class="am-pill-btn ${asMins === m ? 'active' : ''}" data-asmin="${m}">${_itT('autoSilentMinFmt', { m })}</button>`).join('')}
        </div>` : ''}
      </div>
      ${hasBatApi ? `
      <div class="am-extra-card" dir="ltr" style="border-color:${batOk ? 'rgba(16,185,129,0.4)' : 'rgba(217,119,6,0.48)'};">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:0.86rem;font-weight:800;color:var(--text-primary);">${_itT('batTitle')}</span>
          <span class="zk-badge ${batOk ? 'is-due' : 'is-trade'}">${batOk ? 'OK' : '!'}</span>
        </div>
        <div style="font-size:0.71rem;line-height:1.35;color:var(--text-secondary);">${_itT(batOk ? 'batDescOk' : 'batDescWarn')}</div>
        ${batOk ? '' : `<button type="button" id="am-battery-btn" class="it-fx-btn" style="width:100%;margin-top:4px;">${_itT('batOpenBtn')}</button>`}
      </div>` : ''}
    `;
  };
  window._bindAutoSilentAndBatteryCards = function (modal) {
    if (!modal) return;
    const cb = modal.querySelector('#am-autosilent-toggle');
    if (cb) cb.onchange = () => {
      const on = !!cb.checked;
      if (on && typeof ensureFeatureAccess === 'function' && !ensureFeatureAccess('dnd')) { cb.checked = false; return; }
      localStorage.setItem('dheen_auto_silent', on ? 'true' : 'false');
      const opts = modal.querySelector('#am-autosilent-opts');
      if (opts) { opts.style.opacity = on ? '' : '0.45'; opts.style.pointerEvents = on ? '' : 'none'; }
      window._lastAzanAlarmSig = '';
      if (typeof syncAzanAlarmSchedule === 'function') syncAzanAlarmSchedule();
    };
    modal.querySelectorAll('[data-asmin]').forEach(btn => {
      btn.onclick = () => {
        localStorage.setItem('dheen_auto_silent_min', btn.dataset.asmin);
        modal.querySelectorAll('[data-asmin]').forEach(x => x.classList.toggle('active', x === btn));
        window._lastAzanAlarmSig = '';
        if (typeof syncAzanAlarmSchedule === 'function') syncAzanAlarmSchedule();
      };
    });
    const batBtn = modal.querySelector('#am-battery-btn');
    if (batBtn) batBtn.onclick = () => {
      try { if (window.NativeNotif && window.NativeNotif.openAccessSettings) window.NativeNotif.openAccessSettings('battery'); } catch (e) {}
    };
  };

  // === HAID / NIFAS ENGINE ===
  const HAID_LIMITS = {
    shafii: { hMin: 1, hMax: 15, tuhrMin: 15, nMax: 60 },
    hanafi: { hMin: 3, hMax: 10, tuhrMin: 15, nMax: 40 },
    maliki: { hMin: 1, hMax: 15, tuhrMin: 15, nMax: 60 },
    hanbali: { hMin: 1, hMax: 15, tuhrMin: 13, nMax: 40 }
  };
  function _getHaidState() {
    const def = { active: null, logs: [] };
    const st = _getJson('dheen_haid_state_v1', def);
    return (st && Array.isArray(st.logs)) ? st : def;
  }
  function _saveHaidState(st) { _setJson('dheen_haid_state_v1', st); }

  window._dheenIsPrayerPausedByHaid = function (ymd) {
    try {
      const iso = _ymdCompactToIso(ymd);
      const st = _getHaidState();
      if (st.active && iso >= st.active.start) {
        const lim = HAID_LIMITS[_madhab()] || HAID_LIMITS.shafii;
        const maxD = st.active.kind === 'nifas' ? lim.nMax : lim.hMax;
        const dayNum = _daysBetweenIso(st.active.start, iso) + 1;
        if (dayNum >= 1 && dayNum <= maxD) return true;
      }
      for (const l of st.logs) { if (l.start && l.end && iso >= l.start && iso <= l.end) return true; }
    } catch (e) {}
    return false;
  };
  function _countRamadanFastsInRange(startIso, endIso) {
    if (typeof getHijriForGregDate !== 'function') return 0;
    let cnt = 0;
    const endD = new Date(endIso + 'T12:00:00');
    const cur = new Date(startIso + 'T12:00:00');
    for (let i = 0; i < 65 && cur <= endD; i++) {
      try { const h = getHijriForGregDate(cur); if (h && h.hm === 9) cnt++; } catch (e) {}
      cur.setDate(cur.getDate() + 1);
    }
    return cnt;
  }

  // === FIDYAH & FARA'ID PURE ENGINES (Node-tested) ===
  function _computeFidyah(madhab, days, yearsDelayed, muddKg, grainPrice, hanafiGrain) {
    const m = madhab || _madhab();
    const d = Math.max(0, Math.floor(Number(days) || 0));
    const y = Math.max(0, Math.floor(Number(yearsDelayed) || 0));
    const p = Math.max(0, Number(grainPrice) || 0);
    if (m === 'hanafi') {
      const perDayKg = hanafiGrain === 'dates' ? 3.5 : 1.75;
      const totalKg = d * perDayKg;
      return { madhab: m, perDayKg, multiplier: 1, totalKg, totalMudds: null, cashEst: p > 0 ? totalKg * p : 0, compounds: false };
    }
    const perDayKg = Math.max(0.6, Math.min(1.0, Number(muddKg) || 0.675));
    const multiplier = (m === 'shafii') ? (1 + y) : 1;
    const totalMudds = d * multiplier;
    const totalKg = totalMudds * perDayKg;
    return { madhab: m, perDayKg, multiplier, totalKg, totalMudds, cashEst: p > 0 ? totalKg * p : 0, compounds: (m === 'shafii') };
  }
  window._computeFidyah = _computeFidyah;

  function _computeFaraid(inp, madhab) {
    const m = madhab || _madhab();
    const estate = Math.max(0, Number(inp.estate) || 0);
    const deceased = inp.deceased === 'female' ? 'female' : 'male';
    const husband = deceased === 'female' ? (inp.husband ? 1 : 0) : 0;
    const wives = deceased === 'male' ? Math.max(0, Math.min(4, Math.floor(Number(inp.wives) || 0))) : 0;
    const father = inp.father ? 1 : 0;
    const mother = inp.mother ? 1 : 0;
    const sons = Math.max(0, Math.floor(Number(inp.sons) || 0));
    const daughters = Math.max(0, Math.floor(Number(inp.daughters) || 0));
    const brothers = Math.max(0, Math.floor(Number(inp.brothers) || 0));
    const sisters = Math.max(0, Math.floor(Number(inp.sisters) || 0));
    const shafiiMutaakhkhirin = inp.shafiiRadd !== false;
    const hasDesc = (sons + daughters) > 0;
    const hasMaleDesc = sons > 0;
    const hasTwoPlusSibs = (brothers + sisters) >= 2;
    const rows = [], notes = [], blocked = [];
    const addRow = (key, count, fixed, asabah, label) => {
      rows.push({ key, count, fixed: fixed || 0, asabah: !!asabah, share: fixed || 0, isSpouse: (key === 'husband' || key === 'wives'), label });
    };
    const _l = (k, cnt) => (cnt !== undefined ? `${_itT(k)} (${cnt})` : _itT(k));
    if (husband) addRow('husband', 1, hasDesc ? 1 / 4 : 1 / 2, false, _itT('frSpouseF').replace(/\s*\(.*?\)/, ''));
    if (wives > 0) addRow('wives', wives, hasDesc ? 1 / 8 : 1 / 4, false, `${_itT('frSpouseM').replace(/\s*\(.*?\)/, '')} (${wives})`);
    const isUmariyyatan = (husband || wives > 0) && father && mother && !hasDesc && !hasTwoPlusSibs;
    if (mother) {
      if (isUmariyyatan) {
        const sp = husband ? 1 / 2 : 1 / 4;
        addRow('mother', 1, (1 - sp) / 3, false, `${_itT('frMother')} (⅓)`);
        notes.push('frUmariyyatan');
      } else {
        addRow('mother', 1, (hasDesc || hasTwoPlusSibs) ? 1 / 6 : 1 / 3, false, _itT('frMother'));
      }
    }
    if (father) {
      if (hasMaleDesc) addRow('father', 1, 1 / 6, false, _itT('frFather'));
      else if (daughters > 0) addRow('father', 1, 1 / 6, true, _itT('frFather'));
      else addRow('father', 1, 0, true, _itT('frFather'));
    }
    if (sons > 0) {
      addRow('sons', sons, 0, true, _l('frSons', sons));
      if (daughters > 0) addRow('daughters', daughters, 0, true, _l('frDaughters', daughters));
    } else if (daughters > 0) {
      addRow('daughters', daughters, daughters === 1 ? 1 / 2 : 2 / 3, false, _l('frDaughters', daughters));
    }
    const sibsBlocked = (father || hasMaleDesc);
    if (sibsBlocked && (brothers > 0 || sisters > 0)) {
      if (brothers > 0) blocked.push(_l('frBrothers', brothers));
      if (sisters > 0) blocked.push(_l('frSisters', sisters));
    } else if (brothers > 0 || sisters > 0) {
      if (daughters > 0 && brothers === 0) addRow('sisters', sisters, 0, true, _l('frSisters', sisters));
      else if (brothers > 0) {
        addRow('brothers', brothers, 0, true, _l('frBrothers', brothers));
        if (sisters > 0) addRow('sisters', sisters, 0, true, _l('frSisters', sisters));
      } else addRow('sisters', sisters, sisters === 1 ? 1 / 2 : 2 / 3, false, _l('frSisters', sisters));
    }
    if (!rows.length) return { rows: [], blocked, notes: ['frNoHeirs'], totalFrac: 0, baytAlMal: 0, awl: false, radd: false };
    const fixedSum = rows.reduce((s, r) => s + r.fixed, 0);
    const asabahRows = rows.filter(r => r.asabah);
    let awl = false, radd = false, baytAlMal = 0;
    if (fixedSum > 1 + 1e-9) {
      awl = true; notes.push('frAwlApplied');
      rows.forEach(r => { r.share = r.fixed / fixedSum; });
    } else {
      let rem = Math.max(0, 1 - fixedSum);
      if (rem > 1e-9 && asabahRows.length > 0) {
        const w = (r) => (r.key === 'sons' || r.key === 'brothers') ? 2 * r.count : r.count;
        const totalW = asabahRows.reduce((s, r) => s + w(r), 0);
        asabahRows.forEach(r => { r.share = r.fixed + rem * (w(r) / totalW); });
      } else if (rem > 1e-9) {
        const bloodHeirs = rows.filter(r => !r.isSpouse);
        const allowRadd = (m === 'hanafi' || m === 'hanbali') || (m === 'shafii' && shafiiMutaakhkhirin);
        if (allowRadd && bloodHeirs.length > 0) {
          radd = true; notes.push('frRaddApplied');
          const bSum = bloodHeirs.reduce((s, r) => s + r.fixed, 0);
          bloodHeirs.forEach(r => { r.share = r.fixed + rem * (r.fixed / bSum); });
        } else { baytAlMal = rem; notes.push('frBaytAlMal'); }
      }
    }
    const totalFrac = rows.reduce((s, r) => s + r.share, 0);
    rows.forEach(r => { r.pct = r.share * 100; r.amount = estate > 0 ? estate * r.share : 0; r.perPersonAmt = r.count > 0 ? r.amount / r.count : 0; });
    return { rows, blocked, notes, totalFrac, baytAlMal, awl, radd };
  }
  window._computeFaraid = _computeFaraid;

  // === HAWL REMINDER HOOK ===
  function _getHawlState() {
    const def = { enabled: false, hm: 9, hd: 1, label: 'Annual Zakat', pick: 'anchor' };
    return { ...def, ...(_getJson('dheen_hawl_v1', def) || {}) };
  }
  function _daysUntilHijri(curH, targetHm, targetHd) {
    if (!curH) return 999;
    const c = (curH.hm - 1) * 29.53 + curH.hd;
    const t = (targetHm - 1) * 29.53 + targetHd;
    let diff = t - c;
    if (diff < -1) diff += 354.36;
    return Math.round(diff);
  }
  window._getHawlOccasionCards = function (now, hijriDay) {
    const hw = _getHawlState();
    if (!hw.enabled || !hijriDay) return [];
    const diff = _daysUntilHijri(hijriDay, Number(hw.hm) || 9, Number(hw.hd) || 1);
    if (diff < 0 || diff > 10) return [];
    return [{
      key: `zakat_hawl_${hijriDay.hy}_${hw.hm}_${hw.hd}`, type: 'info', itemId: null,
      badgeMl: _itT('hawlBadge'), badgeEn: _itT('hawlBadge'),
      titleMl: diff === 0 ? _itT('hawlDueNow') : _itT('hawlDueSoon', { d: diff }),
      titleEn: diff === 0 ? _itT('hawlDueNow') : _itT('hawlDueSoon', { d: diff }),
      detailMl: hw.label || _itT('hawlReminderTitle'), detailEn: hw.label || _itT('hawlReminderTitle'),
      windowMl: _itT('hawlBadge'), windowEn: _itT('hawlBadge'), priority: diff === 0 ? 1 : 2
    }];
  };

  window._getKhatamDoneCount = function () {
    const kh = _getJson('dheen_khatam_v1', { done: {} });
    return Array.from({ length: 30 }, (_, i) => !!(kh && kh.done && kh.done[i + 1])).filter(Boolean).length;
  };
  window._renderFxButtonHtml = function () {
    return `<button type="button" class="it-fx-btn" onclick="if(typeof window._switchZakatSection==='function') window._switchZakatSection('fx','pick'); else if(typeof openZakatCalculatorModal==='function') openZakatCalculatorModal('fx');"><i data-lucide="arrow-left-right" style="width:14px;height:14px;"></i><span>${_itT('zkFxBtn')}</span></button>`;
  };

  // === DETAILED KITAB & MODERN RULES ACCORDION ===
  window._renderDetailedKitabModernRulesHtml = function (madhab) {
    const m = madhab || _madhab();
    const suf = m === 'hanafi' ? 'ha' : (m === 'shafii' ? 'sh' : 'mh');
    const sections = [
      ['kmA_T', _itT('kmA_B')],
      ['kmB_T', _itT('kmB_B')],
      ['kmC_T', _itT('kmC_B')],
      ['kmD_T', _itT('kmD_B')],
      ['kmE_T', _itT('kmE_B')],
      ['kmF_T', _itT('kmF_' + suf) + '\n' + _itT('kmF_mod')],
      ['kmG_T', _itT('kmG_' + suf)]
    ];
    return `
      <details class="zk-details" style="margin-top:4px;">
        <summary>
          <span style="display:flex;flex-direction:column;gap:2px;">
            <span>${_itT('kmToggle')}</span>
            <span style="font-size:0.78em;font-weight:500;opacity:0.78;">${_itT('kmSub')}</span>
          </span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div class="zk-details-body" style="display:flex;flex-direction:column;gap:9px;">
          ${sections.map(([tk, body]) => `
            <div style="border-bottom:1px solid var(--zk-border);padding-bottom:8px;">
              <div style="font-weight:800;font-size:0.86em;color:var(--zk-emerald-ink);margin-bottom:3px;">${_itT(tk)}</div>
              <div class="zk-note" style="white-space:pre-line;line-height:1.48;">${body}</div>
            </div>`).join('')}
        </div>
      </details>`;
  };

  // === 1. CALCULATOR HOME MENU (8 INDEPENDENT STANDALONE OPTIONS) ===
  window._renderCalcMenuPanel = function (scrEl, ftrEl, onSelectOption, doneLbl) {
    const opts = [
      ['fitr', 'wheat', '', 'cmOptFitrT', 'cmOptFitrS'],
      ['annual', 'wallet', '', 'cmOptAnnualT', 'cmOptAnnualS'],
      ['fidyah', 'utensils', 'is-gold', 'cmOptFidyahT', 'cmOptFidyahS'],
      ['kaffarah', 'scale', 'is-rose', 'cmOptKaffT', 'cmOptKaffS'],
      ['dam', 'flame', 'is-rose', 'cmOptDamT', 'cmOptDamS'],
      ['hawl', 'calendar-clock', 'is-gold', 'cmOptHawlT', 'cmOptHawlS'],
      ['fx', 'arrow-left-right', '', 'cmOptFxT', 'cmOptFxS'],
      ['faraid', 'pie-chart', 'is-gold', 'cmOptFaraidT', 'cmOptFaraidS']
    ];
    scrEl.innerHTML = `
      <div class="zk-step-head">
        <h4 class="zk-step-title">${_itT('cmMenuTitle')}</h4>
        <p class="zk-step-sub">${_itT('cmMenuSub')}</p>
      </div>
      <div class="cm-menu-list">
        ${opts.map(([id, ico, cls, tk, sk]) => `
          <button type="button" class="cm-menu-card" data-cmopt="${id}">
            <span class="it-hub-ico ${cls}"><i data-lucide="${ico}" style="width:16px;height:16px;"></i></span>
            <span class="cm-menu-copy">
              <span class="cm-menu-title">${_itT(tk)}</span>
              <span class="cm-menu-sub">${_itT(sk)}</span>
            </span>
            <span class="cm-menu-chev" aria-hidden="true">›</span>
          </button>`).join('')}
      </div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelectorAll('[data-cmopt]').forEach(b => {
      b.onclick = () => onSelectOption(b.dataset.cmopt);
    });
  };

  // === 2. FITR PICK / EXPLAIN STEP ===
  window._renderFitrPickPanel = function (scrEl, ftrEl, onBackMenu, onContinue) {
    const st = _getJson('dheen_fitr_picks_v1', { self: true });
    const items = [
      ['self', 'fitrP_self'], ['spouse', 'fitrP_spouse'], ['kids', 'fitrP_kids'],
      ['parents', 'fitrP_parents'], ['newborn', 'fitrP_newborn']
    ];
    const cnt = () => items.filter(([k]) => !!st[k]).length;
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
      <div class="zk-callout"><strong>${_itT('fitrIntroT')}</strong><div style="margin-top:4px;">${_itT('fitrIntroB')}</div></div>
      <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('fitrPickT')}</h4></div>
      <div class="zk-list">${items.map(([k, tk]) => _pickRowHtml(k, !!st[k], _itT(tk), '', 'data-ftpk')).join('')}</div>
      <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
    scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
    _bindPickList(scrEl, 'data-ftpk', st, () => {
      _setJson('dheen_fitr_picks_v1', st);
      const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
      if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
      if (err) err.style.display = c === 0 ? 'block' : 'none';
    });
    ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onContinue(Math.max(1, cnt())); };
  };

  // === 3. STANDALONE FIDYAH FLOW (pick -> calc) ===
  window._renderFidyahFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const st = { picks: { perm: true }, daysPerm: 1, daysPreg: 1, daysDelay: 1, yearsDelay: 1, daysDec: 1, muddKg: 0.675, price: '', hanafiGrain: 'wheat', ...(_getJson('dheen_fidyah_v2', {}) || {}) };
    st.picks = st.picks || {};
    const isSh = (mId === 'shafii');
    const isShHb = (mId === 'shafii' || mId === 'hanbali');
    if (step === 'pick') {
      const items = [
        ['perm', 'fidC_perm', 'fidC_permD'],
        ['preg', 'fidC_preg', isShHb ? 'fidC_pregD_sh' : 'fidC_pregD_hm'],
        ['delay', 'fidC_delay', isSh ? 'fidC_delayD_sh' : 'fidC_delayD_ot'],
        ['dec', 'fidC_dec', 'fidC_decD'],
        ['temp', 'fidC_temp', 'fidC_tempD']
      ];
      const cnt = () => items.filter(([k]) => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout"><strong>${_itT('fidIntroT')}</strong><div style="margin-top:4px;">${_itT('fidIntroB')}</div></div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('fidPickT')}</h4></div>
        <div class="zk-list">${items.map(([k, tk, dk]) => _pickRowHtml(k, !!st.picks[k], _itT(tk), _itT(dk), 'data-fdpk')).join('')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-fdpk', st.picks, () => {
        _setJson('dheen_fidyah_v2', st);
        const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
        if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
        if (err) err.style.display = c === 0 ? 'block' : 'none';
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const p = st.picks;
    const onlyTemp = p.temp && !p.perm && !p.preg && !p.delay && !p.dec;
    const drawRes = () => {
      const box = scrEl.querySelector('#it-fd-res'); if (!box) return;
      if (onlyTemp) { box.innerHTML = `<div class="zk-summary-head">${_madhabCap(mId)}</div><div class="zk-res-row"><span>${_itT('fidNoDueMsg')}</span></div>`; return; }
      const dPerm = p.perm ? _computeFidyah(mId, st.daysPerm, 0, st.muddKg, st.price, st.hanafiGrain) : null;
      const dPreg = (p.preg && isShHb) ? _computeFidyah(mId, st.daysPreg, 0, st.muddKg, st.price, st.hanafiGrain) : null;
      const dDelay = (p.delay && isSh) ? _computeFidyah(mId, st.daysDelay, st.yearsDelay, st.muddKg, st.price, st.hanafiGrain) : null;
      const dDec = p.dec ? _computeFidyah(mId, st.daysDec, 0, st.muddKg, st.price, st.hanafiGrain) : null;
      const totKg = (dPerm ? dPerm.totalKg : 0) + (dPreg ? dPreg.totalKg : 0) + (dDelay ? dDelay.totalKg : 0) + (dDec ? dDec.totalKg : 0);
      const totM = ((dPerm && dPerm.totalMudds) || 0) + ((dPreg && dPreg.totalMudds) || 0) + ((dDelay && dDelay.totalMudds) || 0) + ((dDec && dDec.totalMudds) || 0);
      const price = Math.max(0, Number(st.price) || 0);
      box.innerHTML = `
        <div class="zk-summary-head">${_madhabCap(mId)}</div>
        <div class="zk-res-row"><span>${_itT('fidTotalGrain')}</span><span class="zk-res-big">${_fmtNum(totKg, 3)} kg</span></div>
        ${mId !== 'hanafi' ? `<div class="zk-res-row"><span>Mudd</span><span>${totM} Mudd</span></div>` : ''}
        ${price > 0 ? `<div class="zk-res-row"><span>${_itT('fidEstValue')}</span><span>${_fmtNum(totKg * price)}</span></div>` : ''}`;
    };
    const fields = [];
    if (p.perm) fields.push(`<div class="zk-field"><label>${_itT('fidDaysPerm')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysPerm" value="${st.daysPerm}"></div>`);
    if (p.preg) {
      if (isShHb) fields.push(`<div class="zk-field"><label>${_itT('fidDaysPreg')}</label><input type="number" min="0" max="365" class="zk-input" data-fdi="daysPreg" value="${st.daysPreg}"></div>`);
      else fields.push(`<div class="zk-note">${_itT('fidC_pregD_hm')}</div>`);
    }
    if (p.delay) {
      if (isSh) {
        fields.push(`<div class="zk-field"><label>${_itT('fidDaysDelay')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysDelay" value="${st.daysDelay}"></div>`);
        fields.push(`<div class="zk-field"><label>${_itT('fidYears')}</label><input type="number" min="1" max="40" class="zk-input" data-fdi="yearsDelay" value="${st.yearsDelay}"></div>`);
      } else fields.push(`<div class="zk-note">${_itT('fidC_delayD_ot')}</div>`);
    }
    if (p.dec) fields.push(`<div class="zk-field"><label>${_itT('fidDaysDec')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysDec" value="${st.daysDec}"></div>`);
    if (p.temp && !onlyTemp) fields.push(`<div class="zk-note">${_itT('fidNoDueMsg')}</div>`);
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${onlyTemp ? `<div class="zk-callout">${_itT('fidNoDueMsg')}</div>` : `<div class="zk-group">${fields.join('')}
        ${mId === 'hanafi' ? `<div class="zk-seg-sm"><button type="button" class="zk-pill ${st.hanafiGrain !== 'dates' ? 'active' : ''}" data-fhg="wheat">${_itT('fhgWheat')}</button><button type="button" class="zk-pill ${st.hanafiGrain === 'dates' ? 'active' : ''}" data-fhg="dates">${_itT('fhgDates')}</button></div>`
        : `<div class="zk-field"><label>${_itT('fidMuddKg')}</label><div class="zk-seg-sm">${[0.675, 0.70, 0.75].map(v => `<button type="button" class="zk-pill ${Math.abs(Number(st.muddKg) - v) < 0.005 ? 'active' : ''}" data-fmudd="${v}">${v} kg</button>`).join('')}</div></div>`}
        <div class="zk-field"><label>${_itT('fidGrainPrice')}</label><input type="number" step="any" min="0" class="zk-input" data-fdi="price" value="${st.price}" placeholder="0"></div>
      </div>`}
      <div class="zk-summary" id="it-fd-res"></div>
      <div class="zk-note">${_itT(mId === 'hanafi' ? 'fidHanafiNote' : mId === 'maliki' ? 'fidMalikiNote' : mId === 'hanbali' ? 'fidHanbaliNote' : 'fidShafiiNote')}</div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-fdi]').forEach(el => { el.oninput = () => { st[el.dataset.fdi] = el.value; _setJson('dheen_fidyah_v2', st); drawRes(); }; });
    scrEl.querySelectorAll('[data-fhg]').forEach(b => { b.onclick = () => { st.hanafiGrain = b.dataset.fhg; _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    scrEl.querySelectorAll('[data-fmudd]').forEach(b => { b.onclick = () => { st.muddKg = Number(b.dataset.fmudd); _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    drawRes();
  };

  // === 4. STANDALONE KAFFARAH FLOW (pick -> calc) ===
  window._renderKaffarahFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const isShHb = (mId === 'shafii' || mId === 'hanbali');
    const st = { picks: { oath: true }, nSex: 1, nEat: 1, nOath: 1, muddKg: 0.675, price: '', ...(_getJson('dheen_kaff_v2', {}) || {}) };
    st.picks = st.picks || {};
    if (step === 'pick') {
      const items = [
        ['sex', 'kaffC_sex', ''],
        ['eat', 'kaffC_eat', isShHb ? 'kaffC_eatD_sh' : 'kaffC_eatD_hm'],
        ['oath', 'kaffC_oath', ''],
        ['zihar', 'kaffC_zihar', '']
      ];
      const cnt = () => items.filter(([k]) => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout"><strong>${_itT('kaffIntroT')}</strong><div style="margin-top:4px;">${_itT('kaffIntroB')}</div></div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('kaffPickT')}</h4></div>
        <div class="zk-list">${items.map(([k, tk, dk]) => _pickRowHtml(k, !!st.picks[k], _itT(tk), dk ? _itT(dk) : '', 'data-kfpk')).join('')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-kfpk', st.picks, () => {
        _setJson('dheen_kaff_v2', st);
        const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
        if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
        if (err) err.style.display = c === 0 ? 'block' : 'none';
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const p = st.picks;
    const perPoorKg = mId === 'hanafi' ? 1.75 : (Number(st.muddKg) || 0.675);
    const drawRes = () => {
      const box = scrEl.querySelector('#it-kf-res'); if (!box) return;
      const lines = [`<div class="zk-summary-head">${_madhabCap(mId)}</div>`];
      const ramInc = (p.sex ? Math.max(1, parseInt(st.nSex, 10) || 1) : 0) + (p.eat && !isShHb ? Math.max(1, parseInt(st.nEat, 10) || 1) : 0);
      if (ramInc > 0) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:3px;"><strong>${_itT('kaffRamRes')} (×${ramInc})</strong><span>${_itT('kaffFast60', { d: 60 * ramInc, n: 60 * ramInc, kg: _fmtNum(60 * ramInc * perPoorKg, 2) })}</span></div>`);
      if (p.eat && isShHb) lines.push(`<div class="zk-res-row"><span>${_itT('kaffNoRamKaff')}</span></div>`);
      if (p.oath) {
        const no = Math.max(1, parseInt(st.nOath, 10) || 1);
        lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:3px;"><strong>${_itT('fidKaffOathTitle')} (×${no})</strong><span>${_itT('kaffOathRes', { n: 10 * no, kg: _fmtNum(10 * no * perPoorKg, 2), fd: 3 * no })}</span></div>`);
      }
      if (p.zihar) lines.push(`<div class="zk-res-row"><span>${_itT('kaffC_zihar')}</span></div>`);
      box.innerHTML = lines.join('<div class="zk-summary-divider"></div>');
    };
    const fields = [];
    if (p.sex) fields.push(`<div class="zk-field"><label>${_itT('kaffC_sex')} — ${_itT('kaffCountLbl')}</label><input type="number" min="1" max="100" class="zk-input" data-kfi="nSex" value="${st.nSex}"></div>`);
    if (p.eat && !isShHb) fields.push(`<div class="zk-field"><label>${_itT('kaffC_eat')} — ${_itT('kaffCountLbl')}</label><input type="number" min="1" max="100" class="zk-input" data-kfi="nEat" value="${st.nEat}"></div>`);
    if (p.oath) fields.push(`<div class="zk-field"><label>${_itT('kaffC_oath')} — ${_itT('kaffCountLbl')}</label><input type="number" min="1" max="100" class="zk-input" data-kfi="nOath" value="${st.nOath}"></div>`);
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${fields.length ? `<div class="zk-group">${fields.join('')}</div>` : ''}
      <div class="zk-summary" id="it-kf-res"></div>
      <div class="zk-note">${_itT('fidKaffOathBody')}</div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-kfi]').forEach(el => { el.oninput = () => { st[el.dataset.kfi] = el.value; _setJson('dheen_kaff_v2', st); drawRes(); }; });
    drawRes();
  };

  // === 5. STANDALONE HAJJ DAM FLOW (pick -> calc) ===
  window._renderDamFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const st = { picks: { tam: true }, nTam: 1, nWajib: 1, nIhram: 1, nBlock: 1, ...(_getJson('dheen_dam_v2', {}) || {}) };
    st.picks = st.picks || {};
    const items = ['tam', 'wajib', 'ihram', 'hunt', 'block', 'inter'];
    if (step === 'pick') {
      const cnt = () => items.filter(k => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout"><strong>${_itT('damIntroT')}</strong><div style="margin-top:4px;">${_itT('damIntroB')}</div></div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('damPickT')}</h4></div>
        <div class="zk-list">${items.map(k => _pickRowHtml(k, !!st.picks[k], _itT('damC_' + k), '', 'data-dmpk')).join('')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-dmpk', st.picks, () => {
        _setJson('dheen_dam_v2', st);
        const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
        if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
        if (err) err.style.display = c === 0 ? 'block' : 'none';
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const p = st.picks;
    const drawRes = () => {
      const box = scrEl.querySelector('#it-dm-res'); if (!box) return;
      const lines = [`<div class="zk-summary-head">${_itT('cmOptDamT')}</div>`];
      if (p.tam) { const n = Math.max(1, parseInt(st.nTam, 10) || 1); lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${_itT('damC_tam')}</strong><span>${_itT('damR_tam', { n, f: 10 * n, t3: 3 * n, t7: 7 * n })}</span></div>`); }
      if (p.wajib) { const n = Math.max(1, parseInt(st.nWajib, 10) || 1); lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${_itT('damC_wajib')}</strong><span>${_itT('damR_wajib', { n })}</span></div>`); }
      if (p.ihram) { const n = Math.max(1, parseInt(st.nIhram, 10) || 1); lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${_itT('damC_ihram')}</strong><span>${_itT('damR_ihram', { n, f: 3 * n, p: 6 * n, s: 3 * n })}</span></div>`); }
      if (p.hunt) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${_itT('damC_hunt')}</strong><span>${_itT('damR_hunt')}</span></div>`);
      if (p.block) { const n = Math.max(1, parseInt(st.nBlock, 10) || 1); lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${_itT('damC_block')}</strong><span>${_itT('damR_block', { n })}</span></div>`); }
      if (p.inter) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:2px;color:#fecdd3;"><strong>${_itT('damC_inter')}</strong><span>${_itT('damR_inter')}</span></div>`);
      box.innerHTML = lines.join('<div class="zk-summary-divider"></div>');
    };
    const fields = [];
    [['tam', 'nTam'], ['wajib', 'nWajib'], ['ihram', 'nIhram'], ['block', 'nBlock']].forEach(([k, fk]) => {
      if (p[k]) fields.push(`<div class="zk-field"><label>${_itT('damC_' + k)} (${_itT('damCountLbl')})</label><input type="number" min="1" max="50" class="zk-input" data-dmi="${fk}" value="${st[fk]}"></div>`);
    });
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${fields.length ? `<div class="zk-group">${fields.join('')}</div>` : ''}
      <div class="zk-summary" id="it-dm-res"></div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-dmi]').forEach(el => { el.oninput = () => { st[el.dataset.dmi] = el.value; _setJson('dheen_dam_v2', st); drawRes(); }; });
    drawRes();
  };

  // === 6. STANDALONE HAWL FLOW (pick -> calc) ===
  window._renderHawlFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, onJumpAnnual, doneLbl) {
    const hw = _getHawlState();
    const sel = { [hw.pick || 'anchor']: true };
    if (step === 'pick') {
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout"><strong>${_itT('hawlIntroT')}</strong><div style="margin-top:4px;">${_itT('hawlIntroB')}</div></div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('hawlPickT')}</h4></div>
        <div class="zk-list">
          ${_pickRowHtml('know', !!sel.know, _itT('hawlC_know'), '', 'data-hwpk')}
          ${_pickRowHtml('anchor', !!sel.anchor, _itT('hawlC_anchor'), '', 'data-hwpk')}
          ${_pickRowHtml('today', !!sel.today, _itT('hawlC_today'), '', 'data-hwpk')}
        </div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont"><span>${_itT('cmContinue')}</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-hwpk', sel, () => {
        const chosen = Object.keys(sel)[0] || 'anchor';
        hw.pick = chosen;
        if (chosen === 'today' && typeof getHijriForGregDate === 'function') {
          const h = getHijriForGregDate(new Date());
          if (h) { hw.hm = h.hm; hw.hd = h.hd; }
        } else if (chosen === 'anchor') { hw.hm = 9; hw.hd = 1; }
        _setJson('dheen_hawl_v1', hw);
      }, true);
      ftrEl.querySelector('#cm-cont').onclick = () => onSetStep('calc');
      return;
    }
    const curH = (typeof getHijriForGregDate === 'function') ? getHijriForGregDate(new Date()) : null;
    const diff = _daysUntilHijri(curH, Number(hw.hm) || 9, Number(hw.hd) || 1);
    const months = (typeof HIJRI_MONTHS_I18N !== 'undefined' && HIJRI_MONTHS_I18N[state.lang]) || (typeof HIJRI_MONTH_NAMES_EN !== 'undefined' ? HIJRI_MONTH_NAMES_EN : ['', 'Muharram', 'Safar', 'Rabi I', 'Rabi II', 'Jumada I', 'Jumada II', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah']);
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      <div class="zk-group">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-weight:800;">${_itT('hawlEnable')}</span>
          <label class="tracker-switch"><input type="checkbox" id="it-hw-en" ${hw.enabled ? 'checked' : ''}><span class="tracker-switch-slider"></span></label>
        </div>
        <div class="zk-field"><label>${_itT('hawlLabel')}</label><input type="text" id="it-hw-lbl" class="zk-input" value="${_esc(hw.label)}"></div>
        <div class="zk-grid-2">
          <div class="zk-field"><label>${_itT('hawlMonth')}</label><select id="it-hw-hm" class="zk-input">${[1,2,3,4,5,6,7,8,9,10,11,12].map(i => `<option value="${i}" ${Number(hw.hm) === i ? 'selected' : ''}>${i}. ${months[i] || i}</option>`).join('')}</select></div>
          <div class="zk-field"><label>${_itT('hawlDay')}</label><input type="number" min="1" max="30" id="it-hw-hd" class="zk-input" value="${hw.hd}"></div>
        </div>
      </div>
      <div class="zk-summary"><div class="zk-res-row"><span>${_itT('hawlNext')}</span><span class="zk-res-big">${diff === 0 ? _itT('hawlDueNow') : _itT('hawlDueSoon', { d: diff })}</span></div></div>
      <div class="zk-note">${_itT('hawlSetOk')}</div>
      <button type="button" class="zk-primary-btn" id="it-hw-zk">${_itT('cmOptAnnualT')}</button>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    const saveHw = () => {
      hw.enabled = !!((scrEl.querySelector('#it-hw-en') || {}).checked);
      hw.label = ((scrEl.querySelector('#it-hw-lbl') || {}).value || '').trim() || 'Annual Zakat';
      hw.hm = Math.max(1, Math.min(12, parseInt((scrEl.querySelector('#it-hw-hm') || {}).value || '9', 10) || 9));
      hw.hd = Math.max(1, Math.min(30, parseInt((scrEl.querySelector('#it-hw-hd') || {}).value || '1', 10) || 1));
      _setJson('dheen_hawl_v1', hw);
      try { if (typeof updateNotificationBellBadge === 'function') updateNotificationBellBadge(); } catch (e) {}
    };
    ['#it-hw-en', '#it-hw-lbl', '#it-hw-hm', '#it-hw-hd'].forEach(selId => {
      const el = scrEl.querySelector(selId);
      if (el) el.onchange = () => { saveHw(); window._renderHawlFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, onJumpAnnual, doneLbl); };
    });
    scrEl.querySelector('#it-hw-zk').onclick = () => onJumpAnnual(false, 0);
  };

  // === 7. STANDALONE FOREIGN CURRENCY CONVERTER FLOW (pick -> calc) ===
  const _FX_LIST = ['USD', 'AED', 'SAR', 'QAR', 'KWD', 'OMR', 'BHD', 'MYR', 'EUR', 'GBP', 'SGD', 'OTHER'];
  window._renderFxFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, onJumpAnnual, doneLbl) {
    const st = { picks: { USD: true, AED: true }, rows: {}, ...(_getJson('dheen_fx_v2', {}) || {}) };
    st.picks = st.picks || {}; st.rows = st.rows || {};
    if (step === 'pick') {
      const cnt = () => _FX_LIST.filter(c => !!st.picks[c]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout"><strong>${_itT('fxIntroT')}</strong><div style="margin-top:4px;">${_itT('fxIntroB')}</div></div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('fxPickT')}</h4></div>
        <div class="zk-list">${_FX_LIST.map(c => _pickRowHtml(c, !!st.picks[c], c === 'OTHER' ? _itT('fxOther') : c, '', 'data-fxpk')).join('')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-fxpk', st.picks, () => {
        _setJson('dheen_fx_v2', st);
        const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
        if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
        if (err) err.style.display = c === 0 ? 'block' : 'none';
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const chosen = _FX_LIST.filter(c => !!st.picks[c]);
    const calcTot = () => chosen.reduce((s, c) => { const r = st.rows[c] || {}; return s + Math.max(0, parseFloat(r.amt) || 0) * Math.max(0, parseFloat(r.rate) || 0); }, 0);
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${chosen.map(c => {
        const r = st.rows[c] || { code: c === 'OTHER' ? '' : c, amt: '', rate: '' };
        return `<div class="zk-group" style="gap:6px;">
          <div style="font-weight:800;font-size:0.9em;">${c === 'OTHER' ? `<input type="text" class="zk-input" style="max-width:120px;" data-fxc="${c}" data-fxf="code" value="${_esc(r.code)}" placeholder="CODE">` : c}</div>
          <div class="zk-grid-2">
            <div class="zk-field"><label>${_itT('fxAmt')}</label><input type="number" step="any" min="0" class="zk-input" data-fxc="${c}" data-fxf="amt" value="${_esc(r.amt)}" placeholder="0"></div>
            <div class="zk-field"><label>${_itT('fxRate')}</label><input type="number" step="any" min="0" class="zk-input" data-fxc="${c}" data-fxf="rate" value="${_esc(r.rate)}" placeholder="0"></div>
          </div>
        </div>`;
      }).join('')}
      <div class="zk-summary"><div class="zk-res-row"><span>${_itT('fxTotal')}</span><span class="zk-res-big" id="it-fx-tot">${_fmtNum(calcTot())}</span></div></div>
      <button type="button" class="zk-primary-btn" id="it-fx-apply">${_itT('fxApplyBtn')}</button>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-fxc]').forEach(el => {
      el.oninput = () => {
        const c = el.dataset.fxc; st.rows[c] = st.rows[c] || {}; st.rows[c][el.dataset.fxf] = el.value;
        _setJson('dheen_fx_v2', st);
        const tot = scrEl.querySelector('#it-fx-tot'); if (tot) tot.textContent = _fmtNum(calcTot());
      };
    });
    scrEl.querySelector('#it-fx-apply').onclick = () => onJumpAnnual(true, Math.round(calcTot() * 100) / 100);
  };

  // === 8. STANDALONE FARA'ID FLOW (pick -> calc) ===
  window._renderFaraidFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const def = { picks: { spouse: true, father: true, mother: true, sons: true, daughters: true }, estate: '', deceased: 'male', wives: 1, husband: 1, sons: 1, daughters: 1, brothers: 1, sisters: 1, shafiiRadd: true };
    const st = { ...def, ...(_getJson('dheen_faraid_v2', def) || {}) };
    st.picks = st.picks || {};
    const items = ['spouse', 'father', 'mother', 'sons', 'daughters', 'brothers', 'sisters'];
    if (step === 'pick') {
      const cnt = () => items.filter(k => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        <div class="zk-callout" style="white-space:pre-line;"><strong>${_itT('frIntroT')}</strong>\n${_itT('frIntroB')}</div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('frPickT')}</h4></div>
        <div class="zk-list">${items.map(k => _pickRowHtml(k, !!st.picks[k], _itT('frP_' + k), '', 'data-frpk')).join('')}</div>
        <div class="zk-note">${_itT('frNoteNext')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-frpk', st.picks, () => {
        _setJson('dheen_faraid_v2', st);
        const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
        if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
        if (err) err.style.display = c === 0 ? 'block' : 'none';
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const p = st.picks;
    const drawFr = () => {
      const inp = {
        estate: st.estate, deceased: st.deceased,
        husband: (p.spouse && st.deceased === 'female') ? 1 : 0,
        wives: (p.spouse && st.deceased !== 'female') ? st.wives : 0,
        father: p.father ? 1 : 0, mother: p.mother ? 1 : 0,
        sons: p.sons ? st.sons : 0, daughters: p.daughters ? st.daughters : 0,
        brothers: p.brothers ? st.brothers : 0, sisters: p.sisters ? st.sisters : 0,
        shafiiRadd: st.shafiiRadd !== false
      };
      const res = _computeFaraid(inp, mId);
      const box = scrEl.querySelector('#it-fr-res'); if (!box) return;
      box.innerHTML = `
        <div class="zk-summary-head">${_madhabCap(mId)} • ${_itT('frTotalCheck')}: ${_fmtNum(res.totalFrac * 100, 1)}%</div>
        ${res.rows.map(r => `<div class="zk-res-row"><span>${r.label}</span><span style="font-weight:800;">${_fmtNum(r.pct, 2)}%${r.amount > 0 ? ` • ${_fmtNum(r.amount)}` : ''}</span></div>`).join('')}
        ${res.baytAlMal > 1e-6 ? `<div class="zk-res-row"><span>${_itT('frBaytAlMal')}</span><span>${_fmtNum(res.baytAlMal * 100, 2)}%</span></div>` : ''}
        ${res.blocked.length ? `<div class="zk-res-row" style="opacity:0.78;"><span>${_itT('frBlocked')}: ${res.blocked.join(', ')}</span><span>0%</span></div>` : ''}
        ${res.notes.map(nk => `<div class="zk-hint" style="color:var(--zk-sum-muted);margin-top:4px;">${_itT(nk)}</div>`).join('')}`;
    };
    const fields = [];
    if (p.spouse && st.deceased !== 'female') fields.push(`<div class="zk-field"><label>${_itT('frSpouseM')}</label><input type="number" min="1" max="4" id="it-fr-wv" class="zk-input" value="${st.wives}"></div>`);
    if (p.sons) fields.push(`<div class="zk-field"><label>${_itT('frSons')}</label><input type="number" min="1" max="20" id="it-fr-so" class="zk-input" value="${st.sons}"></div>`);
    if (p.daughters) fields.push(`<div class="zk-field"><label>${_itT('frDaughters')}</label><input type="number" min="1" max="20" id="it-fr-da" class="zk-input" value="${st.daughters}"></div>`);
    if (p.brothers) fields.push(`<div class="zk-field"><label>${_itT('frBrothers')}</label><input type="number" min="1" max="20" id="it-fr-br" class="zk-input" value="${st.brothers}"></div>`);
    if (p.sisters) fields.push(`<div class="zk-field"><label>${_itT('frSisters')}</label><input type="number" min="1" max="20" id="it-fr-si" class="zk-input" value="${st.sisters}"></div>`);
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      <div class="zk-group">
        ${p.spouse ? `<div class="zk-field"><label>${_itT('frDeceased')}</label><div class="zk-seg-sm"><button type="button" class="zk-pill ${st.deceased !== 'female' ? 'active' : ''}" data-frdec="male">${_itT('frMale')}</button><button type="button" class="zk-pill ${st.deceased === 'female' ? 'active' : ''}" data-frdec="female">${_itT('frFemale')}</button></div></div>` : ''}
        <div class="zk-field"><label>${_itT('frEstate')}</label><input type="number" step="any" min="0" id="it-fr-est" class="zk-input" value="${_esc(st.estate)}" placeholder="0"></div>
        ${fields.join('')}
        ${mId === 'shafii' ? `<label class="zk-check-row"><input type="checkbox" id="it-fr-sradd" ${st.shafiiRadd !== false ? 'checked' : ''}><span>${_itT('frShafiiRadd')}</span></label>` : ''}
      </div>
      <div class="zk-summary" id="it-fr-res"></div>
      <div class="zk-note">${_itT('frDisclaimer')}</div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="_closeOverlayClean('zakat-calc-modal','zakat-calc')">${doneLbl}</button>`;
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-frdec]').forEach(b => { b.onclick = () => { st.deceased = b.dataset.frdec; _setJson('dheen_faraid_v2', st); window._renderFaraidFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    [['#it-fr-est', 'estate', false], ['#it-fr-wv', 'wives', true], ['#it-fr-so', 'sons', true], ['#it-fr-da', 'daughters', true], ['#it-fr-br', 'brothers', true], ['#it-fr-si', 'sisters', true]].forEach(([sel, k, isN]) => {
      const el = scrEl.querySelector(sel); if (el) el.oninput = () => { st[k] = isN ? (parseInt(el.value, 10) || 1) : el.value; _setJson('dheen_faraid_v2', st); drawFr(); };
    });
    const cbR = scrEl.querySelector('#it-fr-sradd'); if (cbR) cbR.onchange = () => { st.shafiiRadd = !!cbR.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    drawFr();
  };

  // === EMBEDDABLE FAMILY KHATAM PANEL (Inside Quran Recitation Alarm) ===
  window._renderKhatamPanel = function (container, onChange) {
    if (!container) return;
    const draw = () => {
      const kh = _getJson('dheen_khatam_v1', { label: '', names: {}, done: {} });
      kh.names = kh.names || {}; kh.done = kh.done || {};
      const doneCnt = Array.from({ length: 30 }, (_, i) => !!kh.done[i + 1]).filter(Boolean).length;
      const pct = Math.round((doneCnt / 30) * 100);
      container.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="zk-field"><label>${_itT('khSession')}</label><input type="text" id="it-kh-lbl" class="zk-input" value="${_esc(kh.label)}" placeholder="Ramadan Family Khatam"></div>
          <div class="zk-summary">
            <div class="zk-res-row"><span>${_itT('khProgress', { done: doneCnt, pct })}</span></div>
            <div class="it-progress-bar" style="margin-top:6px;"><div class="it-progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="it-khatam-grid">
            ${Array.from({ length: 30 }, (_, i) => {
              const j = i + 1, isD = !!kh.done[j];
              return `<div class="it-juz-cell ${isD ? 'is-done' : ''}">
                <label class="it-juz-top"><span>Juz ${j}</span><input type="checkbox" data-khd="${j}" ${isD ? 'checked' : ''}></label>
                <input type="text" class="it-juz-name" data-khn="${j}" value="${_esc(kh.names[j] || '')}" placeholder="${_itT('khNamePh')}">
              </div>`;
            }).join('')}
          </div>
          <button type="button" class="zk-link-btn" id="it-kh-reset" data-armed="0">${_itT('khReset')}</button>
        </div>`;
      const lblEl = container.querySelector('#it-kh-lbl');
      if (lblEl) lblEl.oninput = () => { kh.label = lblEl.value; _setJson('dheen_khatam_v1', kh); };
      container.querySelectorAll('[data-khd]').forEach(cb => { cb.onchange = () => { kh.done[cb.dataset.khd] = !!cb.checked; _setJson('dheen_khatam_v1', kh); draw(); if (typeof onChange === 'function') onChange(); }; });
      container.querySelectorAll('[data-khn]').forEach(inp => { inp.oninput = () => { kh.names[inp.dataset.khn] = inp.value; _setJson('dheen_khatam_v1', kh); }; });
      const rBtn = container.querySelector('#it-kh-reset');
      if (rBtn) rBtn.onclick = () => {
        if (rBtn.dataset.armed !== '1') { rBtn.dataset.armed = '1'; rBtn.textContent = _itT('khConfirmReset'); return; }
        _setJson('dheen_khatam_v1', { label: kh.label, names: {}, done: {} }); draw(); if (typeof onChange === 'function') onChange();
      };
    };
    draw();
  };

  // === REMINDERS HUB (Clean 2-Tile Row: Haid/Nifas + Qaza-e-Umri only) ===
  window._renderIslamicToolsHubHtml = function () {
    const hSt = _getHaidState();
    const haidActive = !!hSt.active;
    const tiles = [
      ['haid', 'droplet', 'is-rose', _itT('toolHaid'), haidActive ? _itT(hSt.active.kind === 'nifas' ? 'haidStatusNifas' : 'haidStatusHaid') : _itT('toolHaidSub')],
      ['qaza', 'list-checks', '', _itT('toolQaza'), _itT('toolQazaSub')]
    ];
    return `
      <div class="it-hub-card" dir="ltr">
        <div class="it-hub-head">
          <div class="it-hub-title"><i data-lucide="compass" style="width:15px;height:15px;color:#D4AF37;"></i><span>${_itT('hubTitle')}</span></div>
          <span class="zk-madhab-chip">${_madhabCap()}</span>
        </div>
        <div class="it-hub-grid">
          ${tiles.map(([id, ico, cls, name, sub]) => `
            <button type="button" class="it-hub-tile ${cls}" onclick="window.openIslamicTool('${id}')">
              <span class="it-hub-ico"><i data-lucide="${ico}" style="width:15px;height:15px;"></i></span>
              <span style="min-width:0;flex:1;"><div class="it-hub-name">${name}</div><div class="it-hub-sub">${sub}</div></span>
            </button>`).join('')}
        </div>
      </div>`;
  };

  // === HAID / NIFAS & QAZA-E-UMRI MODAL ===
  let _activeTool = null;
  function _closeToolModal() {
    const m = document.getElementById('islamic-tool-modal'); if (m) m.classList.remove('active');
    try { if (history.state && history.state.view === 'modal' && history.state.name === 'islamic-tool') { window._ignoreNextPopstate = true; history.back(); } } catch (e) {}
    if (typeof refreshTrackerViewIfOpen === 'function') refreshTrackerViewIfOpen();
  }
  window._closeIslamicToolModal = _closeToolModal;

  function _ensureModal() {
    let m = document.getElementById('islamic-tool-modal');
    if (!m) {
      m = document.createElement('div'); m.id = 'islamic-tool-modal'; m.className = 'modal-overlay';
      m.onclick = (e) => { if (e.target === m) _closeToolModal(); };
      m.innerHTML = `<div class="modal-sheet zakat-sheet" dir="ltr" onclick="event.stopPropagation()"><div class="zk-header" id="it-header"></div><div class="zk-controls" id="it-controls"></div><div class="zk-scroll" id="it-scroll"></div><div class="zk-footer" id="it-footer"></div></div>`;
      document.body.appendChild(m);
    }
    const uiS = Number((typeof state !== 'undefined' && state.uiScale) || 1);
    m.classList.toggle('zk-large-ui', uiS >= 1.2);
    return m;
  }

  function _renderActive() {
    const hdr = document.getElementById('it-header'), ctrl = document.getElementById('it-controls'), scr = document.getElementById('it-scroll'), ftr = document.getElementById('it-footer');
    if (!hdr || !ctrl || !scr || !ftr) return;
    const prevScroll = scr.scrollTop, doneLbl = typeof txExt === 'function' ? txExt('doneBtn') : 'Done', mId = _madhab();
    ftr.innerHTML = `<button type="button" class="zk-secondary-btn" onclick="window._closeIslamicToolModal()">${doneLbl}</button>`;
    const setHdr = (tk) => {
      hdr.innerHTML = `<h3 class="zk-title"><span class="zk-title-text">${_itT(tk)}</span><span class="zk-madhab-chip">${_madhabCap(mId)}</span></h3><button type="button" class="zk-close-btn" onclick="window._closeIslamicToolModal()" aria-label="Close"><i data-lucide="x" style="width:16px;height:16px;"></i></button>`;
    };
    ctrl.innerHTML = '';
    if (_activeTool === 'haid') {
      setHdr('toolHaid');
      const st = _getHaidState(), lim = HAID_LIMITS[mId] || HAID_LIMITS.shafii, startVal = (st.active && st.active.start) || _todayYmd();
      const activeDays = st.active ? Math.max(1, _daysBetweenIso(st.active.start, _todayYmd()) + 1) : 0;
      const maxD = st.active ? (st.active.kind === 'nifas' ? lim.nMax : lim.hMax) : lim.hMax, exceeded = !!(st.active && activeDays > maxD);
      const ramTotal = st.logs.reduce((s, l) => s + (Number(l.ramadanMissed) || 0), 0) + (st.active ? _countRamadanFastsInRange(st.active.start, _todayYmd()) : 0);
      scr.innerHTML = `
        <div class="zk-banner">${_itT('haidPrivacy')}</div>
        <div class="zk-summary">
          <div class="zk-summary-head">${_itT(st.active ? (st.active.kind === 'nifas' ? 'haidStatusNifas' : 'haidStatusHaid') : 'haidStatusPure')}</div>
          ${st.active ? `<div class="zk-res-row"><span>${_itT('haidStartDate')}: ${st.active.start}</span><span class="zk-res-big">${_itT('haidDayCount', { n: activeDays })}</span></div>` : ''}
          <div class="zk-res-row"><span>${_itT('haidRamadanMissed')}</span><span>${ramTotal}</span></div>
        </div>
        ${exceeded ? `<div class="zk-callout" style="border-color:var(--zk-crimson);color:var(--zk-crimson-ink);">${_itT('haidIstihadaWarn', { m: _madhabCap(mId), kind: _itT(st.active.kind === 'nifas' ? 'haidStatusNifas' : 'haidStatusHaid'), max: maxD })}</div>` : ''}
        <div class="zk-group">${st.active ? `<div class="zk-note">${_itT('haidGhuslNote')}</div><button type="button" class="zk-primary-btn" id="it-haid-end">${_itT('haidEndBtn')}</button>` : `<div class="zk-field"><label>${_itT('haidStartDate')}</label><input type="date" id="it-haid-date" class="zk-input" value="${startVal}"></div><div class="zk-grid-2"><button type="button" class="zk-primary-btn" id="it-haid-start-h">${_itT('haidStartHaid')}</button><button type="button" class="zk-secondary-btn" id="it-haid-start-n">${_itT('haidStartNifas')}</button></div>`}</div>
        <div class="zk-note">${_itT('haidNightStopNote')}</div>
        <div class="zk-group"><div class="zk-group-title"><span>${_itT('haidLimitsTitle')}</span></div><div class="zk-note">${_itT(mId === 'hanafi' ? 'haidLimHanafi' : mId === 'maliki' ? 'haidLimMaliki' : mId === 'hanbali' ? 'haidLimHanbali' : 'haidLimShafii')}</div></div>
        ${st.logs.length ? `<div class="zk-group"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-weight:750;font-size:0.88em;">${_itT('haidHistory')}</span><button type="button" class="zk-link-btn" id="it-haid-clear">${_itT('haidClearLog')}</button></div>${st.logs.slice(0, 12).map(l => `<div class="zk-res-row"><span>${_itT(l.kind === 'nifas' ? 'haidKindN' : 'haidKindH')}: ${l.start} → ${l.end}</span><span>${l.days}d${l.ramadanMissed ? ` • R:${l.ramadanMissed}` : ''}</span></div>`).join('')}</div>` : ''}`;
      const bH = document.getElementById('it-haid-start-h'), bN = document.getElementById('it-haid-start-n'), bE = document.getElementById('it-haid-end'), bC = document.getElementById('it-haid-clear');
      if (bH) bH.onclick = () => { st.active = { kind: 'haid', start: (document.getElementById('it-haid-date') || {}).value || _todayYmd() }; _saveHaidState(st); _renderActive(); };
      if (bN) bN.onclick = () => { st.active = { kind: 'nifas', start: (document.getElementById('it-haid-date') || {}).value || _todayYmd() }; _saveHaidState(st); _renderActive(); };
      if (bE) bE.onclick = () => { const endIso = _todayYmd(), sIso = st.active.start <= endIso ? st.active.start : endIso; st.logs.unshift({ kind: st.active.kind, start: sIso, end: endIso, days: Math.max(1, _daysBetweenIso(sIso, endIso) + 1), ramadanMissed: _countRamadanFastsInRange(sIso, endIso) }); st.logs = st.logs.slice(0, 60); st.active = null; _saveHaidState(st); _renderActive(); };
      if (bC) bC.onclick = () => { st.logs = []; _saveHaidState(st); _renderActive(); };
    } else if (_activeTool === 'qaza') {
      setHdr('qazaTitle');
      const def = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0, fasts: 0 };
      const st = { ...def, ...(_getJson('dheen_qaza_umri_v1', def) || {}) };
      const totalPrayers = st.fajr + st.dhuhr + st.asr + st.maghrib + st.isha + (mId === 'hanafi' ? st.witr : 0);
      const estDays = Math.ceil((st.fajr + st.dhuhr + st.asr + st.maghrib + st.isha) / 5);
      const rows = [['fajr', _itT('qazaFajr')], ['dhuhr', _itT('qazaDhuhr')], ['asr', _itT('qazaAsr')], ['maghrib', _itT('qazaMaghrib')], ['isha', _itT('qazaIsha')], ['witr', `${_itT('qazaWitr')} • ${_itT(mId === 'hanafi' ? 'qazaWitrWajib' : 'qazaWitrSunnah')}`], ['fasts', _itT('qazaFasts')]];
      scr.innerHTML = `
        <div class="zk-summary"><div class="zk-res-row"><span>${_itT('qazaRemaining')}</span><span class="zk-res-big">${totalPrayers}</span></div><div class="zk-res-row"><span>${_itT('qazaEstDays', { d: estDays })}</span><span>${_itT('qazaFasts')}: ${st.fasts}</span></div></div>
        <button type="button" class="zk-primary-btn" id="it-qaza-day">${_itT('qazaDayBtn')}</button>
        <div class="zk-group"><div class="zk-field"><label>${_itT('qazaAddYears')}</label><div style="display:flex;gap:6px;"><input type="number" min="1" max="80" id="it-qaza-yrs" class="zk-input" value="1" style="max-width:110px;"><button type="button" class="zk-secondary-btn" id="it-qaza-add-yrs" style="flex:1;">${_itT('qazaYearsBtn')}</button></div></div></div>
        ${rows.map(([k, lbl]) => `<div class="it-qaza-row"><div class="it-qaza-top"><span style="font-weight:750;font-size:0.88em;">${lbl}</span><span style="font-weight:800;font-size:1.05em;color:var(--zk-emerald-ink);">${st[k] || 0}</span></div><div class="it-qaza-btns"><button type="button" class="it-mini-btn" data-qk="${k}" data-qd="-1">−1</button><button type="button" class="it-mini-btn is-plus" data-qk="${k}" data-qd="1">+1</button><button type="button" class="it-mini-btn" data-qk="${k}" data-qd="5">+5</button><button type="button" class="it-mini-btn" data-qk="${k}" data-qd="10">+10</button></div></div>`).join('')}
        ${mId === 'shafii' ? `<div class="zk-note">${_itT('qazaPriorityNote')}</div>` : ''}
        <button type="button" class="zk-link-btn" id="it-qaza-reset">${_itT('qazaReset')}</button>`;
      scr.querySelectorAll('[data-qk]').forEach(b => { b.onclick = () => { const k = b.dataset.qk, d = parseInt(b.dataset.qd, 10) || 0; st[k] = Math.max(0, (Number(st[k]) || 0) + d); _setJson('dheen_qaza_umri_v1', st); _renderActive(); }; });
      const bDay = document.getElementById('it-qaza-day'), bYr = document.getElementById('it-qaza-add-yrs'), bRs = document.getElementById('it-qaza-reset');
      if (bDay) bDay.onclick = () => { ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(k => { st[k] = Math.max(0, (st[k] || 0) - 1); }); if (mId === 'hanafi') st.witr = Math.max(0, (st.witr || 0) - 1); _setJson('dheen_qaza_umri_v1', st); _renderActive(); };
      if (bYr) bYr.onclick = () => { const n = Math.max(1, Math.min(80, parseInt((document.getElementById('it-qaza-yrs') || {}).value || '1', 10) || 1)) * 365; ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr'].forEach(k => { st[k] = (Number(st[k]) || 0) + n; }); _setJson('dheen_qaza_umri_v1', st); _renderActive(); };
      if (bRs) bRs.onclick = () => { _setJson('dheen_qaza_umri_v1', def); _renderActive(); };
    }
    scr.scrollTop = prevScroll;
    if (typeof initLucide === 'function') initLucide();
  }

  window.openIslamicTool = function (toolId, subTab) {
    if (toolId === 'khatam') { if (typeof openQuranRecitationAlarmModal === 'function') openQuranRecitationAlarmModal('khatam'); return; }
    if (['fitr', 'annual', 'fidyah', 'kaffarah', 'dam', 'hawl', 'fx', 'faraid'].includes(toolId)) {
      if (typeof openZakatCalculatorModal === 'function') openZakatCalculatorModal(toolId, subTab);
      return;
    }
    if (toolId !== 'haid' && toolId !== 'qaza') return;
    _activeTool = toolId;
    const m = _ensureModal(); m.classList.remove('zk-no-anim'); _renderActive();
    const s = document.getElementById('it-scroll'); if (s) s.scrollTop = 0;
    if (!m.classList.contains('active')) { try { history.pushState({ view: 'modal', name: 'islamic-tool' }, ''); } catch (e) {} }
    m.classList.add('active');
    setTimeout(() => { m.classList.add('zk-no-anim'); }, 320);
  };
  window._refreshIslamicToolModal = function () {
    const m = document.getElementById('islamic-tool-modal');
    if (m && m.classList.contains('active') && _activeTool) _renderActive();
  };
})();
