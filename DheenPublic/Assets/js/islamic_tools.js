// === DHEEN ISLAMIC TOOLS & 8-MODULE STANDALONE CALCULATOR SUITE (Live-Linked to getFiqhMadhab()) ===
(function () {
  'use strict';

  function _itT(key, vars) {
    const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
    const tbl = window._ISLAMIC_TOOLS_I18N || {};
    const ext = window._ICX_I18N || {};
    let s = (tbl[lang] && tbl[lang][key]) || (ext[lang] && ext[lang][key]) || (tbl.en && tbl.en[key]) || (ext.en && ext.en[key]) || (tbl.ml && tbl.ml[key]) || (ext.ml && ext.ml[key]) || key;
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
  window._getAutoSilentCfg = function () {
    const mode = localStorage.getItem('dheen_auto_silent_mode') === 'manual' ? 'manual' : 'azan';
    const rawS = localStorage.getItem('dheen_auto_silent_start_min');
    const pS = (rawS === null || rawS === '') ? 1 : parseInt(rawS, 10);
    const startMin = isNaN(pS) ? 1 : Math.max(0, Math.min(180, pS));
    const rawD = localStorage.getItem('dheen_auto_silent_min');
    const pD = (rawD === null || rawD === '') ? 15 : parseInt(rawD, 10);
    const durMin = isNaN(pD) ? 15 : Math.max(1, Math.min(180, pD));
    return { enabled: localStorage.getItem('dheen_auto_silent') === 'true', mode, startMin, durMin };
  };
  window._renderAutoSilentAndBatteryCards = function () {
    const hasDndApi = !!(window.NativeNotif && typeof window.NativeNotif.hasDndPermission === 'function');
    const cfg = window._getAutoSilentCfg();
    const asOn = cfg.enabled;
    const batOk = (!window.NativeNotif || typeof window.NativeNotif.isIgnoringBatteryOptimizations !== 'function') ? true : !!window.NativeNotif.isIgnoringBatteryOptimizations();
    const hasBatApi = !!(window.NativeNotif && typeof window.NativeNotif.openAccessSettings === 'function');
    return `
      <div class="am-extra-card" dir="ltr">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:0.86rem;font-weight:800;color:var(--text-primary);">${_itT('autoSilentTitle')}</span>
          ${hasDndApi ? `<label class="tracker-switch" aria-label="Auto Silent"><input type="checkbox" id="am-autosilent-toggle" ${asOn ? 'checked' : ''} /><span class="tracker-switch-slider"></span></label>` : ''}
        </div>
        <div style="font-size:0.71rem;line-height:1.35;color:var(--text-secondary);">${hasDndApi ? _itT('autoSilentDescNew') : _itT('autoSilentIosNote')}</div>
        ${hasDndApi ? `<div id="am-autosilent-opts" style="display:flex;flex-direction:column;gap:7px;margin-top:2px;${asOn ? '' : 'opacity:0.45;pointer-events:none;'}">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span class="am-num-lbl">${_itT('autoSilentStartLbl')}</span>
            <div class="am-pill-row">
              <button type="button" class="am-pill-btn ${cfg.mode === 'azan' ? 'active' : ''}" data-asmode="azan">${_itT('autoSilentModeAzan')}</button>
              <button type="button" class="am-pill-btn ${cfg.mode === 'manual' ? 'active' : ''}" data-asmode="manual">${_itT('autoSilentModeManual')}</button>
            </div>
          </div>
          <div class="am-num-row" id="am-as-start-wrap" style="display:${cfg.mode === 'manual' ? 'flex' : 'none'};">
            <label class="am-num-lbl" for="am-as-start-in">${_itT('autoSilentAfterMinLbl')}</label>
            <div class="am-num-wrap">
              <input type="number" id="am-as-start-in" class="am-num-in" min="0" max="180" inputmode="numeric" value="${cfg.startMin}" />
              <span class="am-num-unit">${_itT('autoSilentMinUnit')}</span>
            </div>
          </div>
          <div class="am-num-row">
            <label class="am-num-lbl" for="am-as-dur-in">${_itT('autoSilentDurLbl')}</label>
            <div class="am-num-wrap">
              <input type="number" id="am-as-dur-in" class="am-num-in" min="1" max="180" inputmode="numeric" value="${cfg.durMin}" />
              <span class="am-num-unit">${_itT('autoSilentMinUnit')}</span>
            </div>
          </div>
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
    const resync = () => {
      window._lastAzanAlarmSig = '';
      if (typeof syncAzanAlarmSchedule === 'function') syncAzanAlarmSchedule();
    };
    const cb = modal.querySelector('#am-autosilent-toggle');
    if (cb) cb.onchange = () => {
      const on = !!cb.checked;
      if (on && typeof ensureFeatureAccess === 'function' && !ensureFeatureAccess('dnd')) {
        cb.checked = false;
        const onDndReturn = () => {
          setTimeout(() => {
            try {
              if (window.NativeNotif && typeof window.NativeNotif.hasDndPermission === 'function' && window.NativeNotif.hasDndPermission()) {
                localStorage.setItem('dheen_auto_silent', 'true');
                const c2 = document.getElementById('am-autosilent-toggle');
                const o2 = document.getElementById('am-autosilent-opts');
                if (c2) c2.checked = true;
                if (o2) { o2.style.opacity = ''; o2.style.pointerEvents = ''; }
                resync();
              }
            } catch (e) {}
            window.removeEventListener('focus', onDndReturn);
          }, 350);
        };
        window.addEventListener('focus', onDndReturn);
        return;
      }
      localStorage.setItem('dheen_auto_silent', on ? 'true' : 'false');
      const opts = modal.querySelector('#am-autosilent-opts');
      if (opts) { opts.style.opacity = on ? '' : '0.45'; opts.style.pointerEvents = on ? '' : 'none'; }
      resync();
    };
    modal.querySelectorAll('[data-asmode]').forEach(btn => {
      btn.onclick = () => {
        const m = btn.dataset.asmode === 'manual' ? 'manual' : 'azan';
        localStorage.setItem('dheen_auto_silent_mode', m);
        modal.querySelectorAll('[data-asmode]').forEach(x => x.classList.toggle('active', x === btn));
        const sw = modal.querySelector('#am-as-start-wrap');
        if (sw) sw.style.display = m === 'manual' ? 'flex' : 'none';
        resync();
      };
    });
    const startIn = modal.querySelector('#am-as-start-in');
    if (startIn) {
      startIn.oninput = () => {
        const v = String(startIn.value || '').trim();
        if (v === '') return;
        const n = parseInt(v, 10);
        if (!isNaN(n)) {
          localStorage.setItem('dheen_auto_silent_start_min', String(Math.max(0, Math.min(180, n))));
          resync();
        }
      };
      startIn.onblur = () => {
        const n = parseInt(String(startIn.value || '').trim(), 10);
        const clamped = isNaN(n) ? 1 : Math.max(0, Math.min(180, n));
        startIn.value = String(clamped);
        localStorage.setItem('dheen_auto_silent_start_min', String(clamped));
        resync();
      };
    }
    const durIn = modal.querySelector('#am-as-dur-in');
    if (durIn) {
      durIn.oninput = () => {
        const v = String(durIn.value || '').trim();
        if (v === '') return;
        const n = parseInt(v, 10);
        if (!isNaN(n)) {
          localStorage.setItem('dheen_auto_silent_min', String(Math.max(1, Math.min(180, n))));
          resync();
        }
      };
      durIn.onblur = () => {
        const n = parseInt(String(durIn.value || '').trim(), 10);
        const clamped = isNaN(n) ? 15 : Math.max(1, Math.min(180, n));
        durIn.value = String(clamped);
        localStorage.setItem('dheen_auto_silent_min', String(clamped));
        resync();
      };
    }
    const batBtn = modal.querySelector('#am-battery-btn');
    if (batBtn) batBtn.onclick = () => {
      try { if (window.NativeNotif && window.NativeNotif.openAccessSettings) window.NativeNotif.openAccessSettings('battery'); } catch (e) {}
    };
  };

  function _whoBoxHtml(bodyKey, isOpen) {
    return `
      <details class="zk-details zk-who-card" ${isOpen ? 'open' : ''}>
        <summary>
          <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
            <span>${_itT('whoTitle')}</span>
            <span style="font-size:0.75em;font-weight:500;opacity:0.78;">${_itT('whoBtnNote')}</span>
          </span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div class="zk-details-body"><div class="zk-who-body">${_itT(bodyKey)}</div></div>
      </details>`;
  }
  window._renderWhoBoxHtml = _whoBoxHtml;

  function _termsBoxHtml(modKey) {
    return `
      <details class="zk-details">
        <summary>
          <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
            <span>${_itT('termsTitle')}</span>
            <span style="font-size:0.75em;font-weight:500;opacity:0.78;">${_itT('termsSub')}</span>
          </span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div class="zk-details-body"><div class="zk-who-body">${_itT('tGl_' + modKey)}</div></div>
      </details>`;
  }
  window._renderTermsBoxHtml = _termsBoxHtml;

  function _inSumDetHtml(titleKey, bodyHtml) {
    return `<details class="zk-details zk-in-sum"><summary><span>${_itT(titleKey)}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body">${bodyHtml}</div></details>`;
  }
  function _introDetHtml(titleKey, bodyHtml) {
    return `<details class="zk-details zk-intro-det"><summary><span>${_itT(titleKey)}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${bodyHtml}</div></div></details>`;
  }
  function _finalGiveHtml(items) {
    const arr = Array.isArray(items) && items.length ? items : [{ title: _itT('finalGiveNothing'), mode: 'single', value: '0' }];
    const hasSections = arr.some(it => it && it.section);
    const cardCount = arr.filter(it => it && !it.section && !it.alt).length;
    const body = arr.map(it => {
      if (!it) return '';
      if (it.section) {
        return `<div class="zk-fg-sec-hd">${it.section}</div>`;
      }
      if (it.mode || Array.isArray(it.options) || Array.isArray(it.notes)) {
        const badgeType = it.badge || (it.mode === 'or' ? 'or' : (it.mode === 'order' ? 'order' : ''));
        const cardCls = badgeType === 'or' ? 'is-or' : (badgeType === 'order' ? 'is-order' : '');
        const badgeHtml = badgeType === 'or'
          ? `<span class="zk-fg-badge is-or">${_itT('fgChooseOne')}</span>`
          : (badgeType === 'order' ? `<span class="zk-fg-badge is-order">${_itT('fgStrictOrder')}</span>` : '');
        const titleStr = String(it.title != null ? it.title : (it.label != null ? it.label : ''));
        const valStr = it.value != null ? String(it.value) : '';
        const optsHtml = Array.isArray(it.options) && it.options.length
          ? `<div class="zk-fg-opts">${it.options.map((op, idx) => {
              if (!op) return '';
              const prev = idx > 0 ? it.options[idx - 1] : null;
              const needOrSep = badgeType === 'or' && idx > 0 && !op.fallback && prev && !prev.fallback;
              const sep = needOrSep ? `<span class="zk-fg-or-sep">${_itT('finalGiveOr')}</span>` : '';
              return `${sep}<div class="zk-fg-opt ${op.fallback ? 'is-fallback' : ''}">${op.tag ? `<span class="zk-fg-opt-tag">${op.tag}</span>` : ''}<span class="zk-fg-opt-txt">${op.text}</span>${op.note ? `<span class="zk-fg-opt-note">${op.note}</span>` : ''}</div>`;
            }).join('')}</div>`
          : '';
        const notesHtml = Array.isArray(it.notes)
          ? it.notes.filter(Boolean).map(n => {
              const txt = typeof n === 'string' ? n : String(n.text || '');
              const warn = typeof n === 'object' && !!n.warn;
              return txt ? `<div class="zk-fg-sub ${warn ? 'is-warn' : ''}">${txt}</div>` : '';
            }).join('')
          : '';
        return `<div class="zk-fg-card ${cardCls}">${(titleStr || badgeHtml) ? `<div class="zk-fg-card-top"><span class="zk-give-lbl">${titleStr}</span>${badgeHtml}</div>` : ''}${valStr ? `<div class="zk-fg-main-val">${valStr}</div>` : ''}${optsHtml}${notesHtml}</div>`;
      }
      const valStr = String(it.value == null ? '' : it.value);
      const lblStr = String(it.label == null ? '' : it.label);
      const stacked = valStr.length > 18 || lblStr.length > 48;
      return `<div class="zk-give-item ${it.alt ? 'is-alt' : ''} ${stacked ? 'is-stacked' : ''}"><span class="zk-give-lbl">${it.alt ? '' : '• '}${lblStr}</span><span class="zk-give-val">${valStr}</span></div>`;
    }).join('');
    return `
      <div class="zk-give-divider"></div>
      <div class="zk-give-head">${_itT('finalGiveTitle')}</div>
      ${(!hasSections && cardCount >= 2) ? `<div class="zk-fg-note-all">${_itT('fgMustAll')}</div>` : ''}
      <div class="zk-give-list">${body}</div>`;
  }
  window._renderFinalGiveHtml = _finalGiveHtml;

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

  // === EXACT RATIONAL HELPERS (for Fara'id Asl al-Mas'alah) ===
  function _gcd(a, b) { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) { const t = a % b; a = b; b = t; } return a || 1; }
  function _lcm(a, b) { return (!a || !b) ? (a || b || 1) : Math.abs(Math.round(a / _gcd(a, b) * b)); }
  function _toFrac(val, maxDen) {
    if (val <= 1e-9) return '0';
    if (val >= 1 - 1e-9) return '1';
    const md = maxDen || 1080;
    let bestN = Math.round(val), bestD = 1, bestErr = Math.abs(val - bestN);
    for (let d = 2; d <= md; d++) {
      const n = Math.round(val * d);
      const err = Math.abs(val - n / d);
      if (err < bestErr - 1e-9) { bestN = n; bestD = d; bestErr = err; if (err < 1e-9) break; }
    }
    const g = _gcd(bestN, bestD);
    return `${bestN / g}/${bestD / g}`;
  }

  function _computeFaraid(inp, madhab) {
    const m = madhab || _madhab();
    const estate = Math.max(0, Number(inp.estate) || 0);
    const deceased = inp.deceased === 'female' ? 'female' : 'male';
    const husband = deceased === 'female' ? (inp.husband ? 1 : 0) : 0;
    const wives = deceased === 'male' ? Math.max(0, Math.min(4, Math.floor(Number(inp.wives) || 0))) : 0;
    const father = inp.father ? 1 : 0;
    const mother = inp.mother ? 1 : 0;
    const grandFather = inp.grandFather ? 1 : 0;
    const matGm = inp.matGm ? 1 : 0;
    const patGm = inp.patGm ? 1 : 0;
    const sons = Math.max(0, Math.floor(Number(inp.sons) || 0));
    const daughters = Math.max(0, Math.floor(Number(inp.daughters) || 0));
    const sonSons = Math.max(0, Math.floor(Number(inp.sonSons) || 0));
    const sonDaughters = Math.max(0, Math.floor(Number(inp.sonDaughters) || 0));
    const brothers = Math.max(0, Math.floor(Number(inp.brothers) || 0));
    const sisters = Math.max(0, Math.floor(Number(inp.sisters) || 0));
    const patBrothers = Math.max(0, Math.floor(Number(inp.patBrothers) || 0));
    const patSisters = Math.max(0, Math.floor(Number(inp.patSisters) || 0));
    const utSibs = Math.max(0, Math.floor(Number(inp.utSibs) || 0));
    const paternalUncle = Math.max(0, Math.floor(Number(inp.paternalUncle) || 0));
    const shafiiMutaakhkhirin = inp.shafiiRadd !== false;

    const effGf = (grandFather && !father) ? 1 : 0;
    const hasMaleDesc = (sons > 0 || sonSons > 0);
    const hasFemaleDesc = (daughters > 0 || (sons === 0 && sonDaughters > 0));
    const hasDesc = (sons + daughters + (sons === 0 ? (sonSons + sonDaughters) : 0)) > 0;
    const effMatGm = (matGm && !mother) ? 1 : 0;
    // Hanbali (Al-Mughni): father does NOT block paternal grandmother (father's mother)! Shafi'i/Hanafi/Maliki DO block her by father.
    const effPatGm = (patGm && !mother && (m === 'hanbali' || !father)) ? 1 : 0;
    const gmCount = effMatGm + effPatGm;
    const hasTwoPlusSibs = (brothers + sisters + patBrothers + patSisters + utSibs) >= 2;

    const rows = [], notes = [], blocked = [];
    const addRow = (key, count, fixed, asabah, label, fracStr, reasonStr, roleKey) => {
      if (count <= 0) return;
      rows.push({ key, count, fixed: fixed || 0, asabah: !!asabah, share: fixed || 0, isSpouse: (key === 'husband' || key === 'wives'), label, fracStr: fracStr || '', reasonStr: reasonStr || '', roleKey: roleKey || '' });
    };
    const _l = (k, cnt) => (cnt !== undefined ? `${_itT(k)} (${cnt})` : _itT(k));
    const _blk = (lbl, cnt) => { if (cnt > 0) blocked.push(cnt > 1 ? `${lbl} (${cnt})` : lbl); };

    // Record blocked ascendants / grandmothers / grandchildren
    if (grandFather && father) _blk(_itT('frGrandFather'), 1);
    if (matGm && mother) _blk(_itT('frMatGm'), 1);
    if (patGm && (mother || (father && m !== 'hanbali'))) _blk(_itT('frPatGm'), 1);
    if (sons > 0) {
      if (sonSons > 0) _blk(_itT('frSonSons'), sonSons);
      if (sonDaughters > 0) _blk(_itT('frSonDaughters'), sonDaughters);
    }

    // 1. Spouse
    if (husband) addRow('husband', 1, hasDesc ? 1 / 4 : 1 / 2, false, _itT('frSpouseF').replace(/\s*\(.*?\)/, ''), hasDesc ? '1/4' : '1/2', _itT(hasDesc ? 'frReasonSpouseDesc' : 'frReasonSpouseNoDesc'), '');
    if (wives > 0) addRow('wives', wives, hasDesc ? 1 / 8 : 1 / 4, false, `${_itT('frSpouseM').replace(/\s*\(.*?\)/, '')} (${wives})`, hasDesc ? '1/8' : '1/4', _itT(hasDesc ? 'frReasonSpouseDesc' : 'frReasonSpouseNoDesc'), 'frRoleWife');

    // 2. Mother & Grandmothers
    const isUmariyyatan = (husband || wives > 0) && father && mother && !hasDesc && !hasTwoPlusSibs;
    if (mother) {
      if (isUmariyyatan) {
        const sp = husband ? 1 / 2 : 1 / 4;
        addRow('mother', 1, (1 - sp) / 3, false, `${_itT('frMother')} (⅓)`, '⅓ rem', _itT('frUmariyyatan'), '');
        notes.push('frUmariyyatan');
      } else {
        addRow('mother', 1, (hasDesc || hasTwoPlusSibs) ? 1 / 6 : 1 / 3, false, _itT('frMother'), (hasDesc || hasTwoPlusSibs) ? '1/6' : '1/3', _itT((hasDesc || hasTwoPlusSibs) ? 'frReasonParents' : 'frReasonNoParents'), '');
      }
    } else if (gmCount > 0) {
      if (effMatGm && effPatGm) {
        addRow('grandmothers', 2, 1 / 6, false, `${_itT('frMatGm')} + ${_itT('frPatGm')}`, '1/6', _itT('frFixedLbl'), 'frRoleGm');
      } else if (effMatGm) {
        addRow('matGm', 1, 1 / 6, false, _itT('frMatGm'), '1/6', _itT('frFixedLbl'), '');
      } else {
        addRow('patGm', 1, 1 / 6, false, _itT('frPatGm'), '1/6', _itT('frFixedLbl'), '');
      }
    }

    // 3. Father (and Hanbali paternal grandmother coexistence already handled above)
    if (father) {
      if (hasMaleDesc) addRow('father', 1, 1 / 6, false, _itT('frFather'), '1/6', _itT('frFixedLbl'), '');
      else if (hasFemaleDesc) addRow('father', 1, 1 / 6, true, _itT('frFather'), '1/6+', _itT('frResidueWithD'), '');
      else addRow('father', 1, 0, true, _itT('frFather'), 'Asabah', _itT('frResidueLbl'), '');
    }

    // 4. Descendants (Children & Agnatic Grandchildren)
    const effSonSons = (sons === 0) ? sonSons : 0;
    const effSonDaughters = (sons === 0) ? sonDaughters : 0;
    if (sons > 0) {
      addRow('sons', sons, 0, true, _l('frSons', sons), 'Asabah', _itT('frResidueLbl'), 'frRoleSon');
      if (daughters > 0) addRow('daughters', daughters, 0, true, _l('frDaughters', daughters), 'Asabah', _itT('frResidueLbl'), 'frRoleDaughter');
    } else {
      if (daughters > 0) {
        addRow('daughters', daughters, daughters === 1 ? 1 / 2 : 2 / 3, false, _l('frDaughters', daughters), daughters === 1 ? '1/2' : '2/3', _itT('frFixedLbl'), 'frRoleDaughter');
      }
      if (effSonSons > 0) {
        if (effSonDaughters > 0 && daughters >= 2) notes.push('frBlessedBro');
        addRow('sonSons', effSonSons, 0, true, _l('frSonSons', effSonSons), 'Asabah', _itT('frResidueLbl'), 'frRoleSonSon');
        if (effSonDaughters > 0) addRow('sonDaughters', effSonDaughters, 0, true, _l('frSonDaughters', effSonDaughters), 'Asabah', _itT('frResidueLbl'), 'frRoleSonDaughter');
      } else if (effSonDaughters > 0) {
        if (daughters === 0) addRow('sonDaughters', effSonDaughters, effSonDaughters === 1 ? 1 / 2 : 2 / 3, false, _l('frSonDaughters', effSonDaughters), effSonDaughters === 1 ? '1/2' : '2/3', _itT('frFixedLbl'), 'frRoleSonDaughter');
        else if (daughters === 1) addRow('sonDaughters', effSonDaughters, 1 / 6, false, _l('frSonDaughters', effSonDaughters), '1/6', _itT('frComp23'), 'frRoleSonDaughter');
        else _blk(_itT('frSonDaughters'), effSonDaughters);
      }
    }

    // 5. SPECIAL CASE: AL-AKDARIYYAH (Shafi'i / Maliki / Hanbali — Zayd ibn Thabit)
    const isAkdariyyah = (m !== 'hanafi') && husband && mother && effGf && !hasDesc && !utSibs &&
      brothers === 0 && patBrothers === 0 && ((sisters === 1 && patSisters === 0) || (sisters === 0 && patSisters === 1));
    if (isAkdariyyah) {
      const sisIsFull = (sisters === 1);
      const akRows = [
        { key: 'husband', count: 1, fixed: 1 / 2, asabah: false, share: 9 / 27, isSpouse: true, label: _itT('frSpouseF').replace(/\s*\(.*?\)/, ''), fracStr: '9/27', reasonStr: 'Al-Akdariyyah', roleKey: '' },
        { key: 'mother', count: 1, fixed: 1 / 3, asabah: false, share: 6 / 27, isSpouse: false, label: _itT('frMother'), fracStr: '6/27', reasonStr: 'Al-Akdariyyah', roleKey: '' },
        { key: 'grandFather', count: 1, fixed: 1 / 6, asabah: false, share: 8 / 27, isSpouse: false, label: _itT('frGrandFather'), fracStr: '8/27', reasonStr: 'Al-Akdariyyah', roleKey: '' },
        { key: sisIsFull ? 'sisters' : 'patSisters', count: 1, fixed: 1 / 2, asabah: false, share: 4 / 27, isSpouse: false, label: _l(sisIsFull ? 'frSisters' : 'frPatSisters', 1), fracStr: '4/27', reasonStr: 'Al-Akdariyyah', roleKey: sisIsFull ? 'frRoleSister' : 'frRolePatSister' }
      ];
      akRows.forEach(r => { r.pct = r.share * 100; r.perPersonPct = r.pct; r.amount = estate * r.share; r.perPersonAmt = r.amount; });
      if (paternalUncle > 0) _blk(_itT('frPaternalUncle'), paternalUncle);
      return { rows: akRows, blocked, notes: ['frAkdariyyah'], totalFrac: 1, baytAlMal: 0, awl: true, radd: false, hasBloodRemainder: false, asl: 27, aslTag: '27 (Akdariyyah)' };
    }

    // 6a. SPECIAL CASE: AL-MALIKIYYAH & SHIBH AL-MALIKIYYAH (Maliki ONLY!)
    // Husband + Mother + Grandfather + 2+ uterine sibs + full brother (or paternal brother):
    // In Maliki, the brother gets 0 and the grandfather takes the entire 1/3 remainder!
    const isMalikiyyah = (m === 'maliki') && husband && mother && effGf && !hasDesc && !father && utSibs >= 2 && (brothers > 0 || patBrothers > 0);
    if (isMalikiyyah) {
      addRow('grandFather', 1, 1 / 3, false, _itT('frGrandFather'), '1/3', brothers > 0 ? 'Al-Malikiyyah' : 'Shibh al-Malikiyyah', '');
      _blk(_itT('frUtSibs'), utSibs);
      _blk(_itT('frBrothers'), brothers);
      _blk(_itT('frSisters'), sisters);
      _blk(_itT('frPatBrothers'), patBrothers);
      _blk(_itT('frPatSisters'), patSisters);
      _blk(_itT('frPaternalUncle'), paternalUncle);
      notes.push(brothers > 0 ? 'frMalikiyyahNote' : 'frShibhMalikiyyahNote');
      rows.forEach(r => { r.pct = r.share * 100; r.perPersonPct = r.pct / r.count; r.amount = estate * r.share; r.perPersonAmt = r.amount / r.count; });
      return { rows, blocked, notes, totalFrac: 1, baytAlMal: 0, awl: false, radd: false, hasBloodRemainder: false, asl: 6, aslTag: brothers > 0 ? '6 (Malikiyyah)' : '6 (Shibh al-Malikiyyah)' };
    }

    // 6b. SPECIAL CASE: AL-MUSHARRAKAH / AL-HIMARIYYAH (Shafi'i / Maliki — STRICT guard: Husband + Mother/GM + 2+ utSibs + >=1 full brother!)
    const isMusharrakah = (m === 'shafii' || m === 'maliki') && husband && (mother || gmCount > 0) && !hasDesc && !father && !effGf && utSibs >= 2 && brothers > 0;
    if (isMusharrakah) {
      const totalShared = utSibs + brothers + sisters;
      const each = (1 / 3) / totalShared;
      addRow('utSibs', utSibs, each * utSibs, false, _l('frUtSibs', utSibs), `${utSibs}/${3 * totalShared}`, 'Al-Musharrakah', 'frRoleUtSib');
      addRow('brothers', brothers, each * brothers, false, _l('frBrothers', brothers), `${brothers}/${3 * totalShared}`, 'Al-Musharrakah', 'frRoleBrother');
      if (sisters > 0) addRow('sisters', sisters, each * sisters, false, _l('frSisters', sisters), `${sisters}/${3 * totalShared}`, 'Al-Musharrakah', 'frRoleSister');
      if (patBrothers > 0) _blk(_itT('frPatBrothers'), patBrothers);
      if (patSisters > 0) _blk(_itT('frPatSisters'), patSisters);
      if (paternalUncle > 0) _blk(_itT('frPaternalUncle'), paternalUncle);
      notes.push('frMusharrakah');
      const asl = _lcm(6, 3 * totalShared);
      rows.forEach(r => { r.pct = r.share * 100; r.perPersonPct = r.pct / r.count; r.amount = estate * r.share; r.perPersonAmt = r.amount / r.count; });
      return { rows, blocked, notes, totalFrac: 1, baytAlMal: 0, awl: false, radd: false, hasBloodRemainder: false, asl, aslTag: `${asl} (Musharrakah)` };
    }

    // 7. Uterine Siblings (blocked by any descendant, father, or grandfather)
    if (utSibs > 0) {
      if (hasDesc || father || effGf) _blk(_itT('frUtSibs'), utSibs);
      else addRow('utSibs', utSibs, utSibs === 1 ? 1 / 6 : 1 / 3, false, _l('frUtSibs', utSibs), utSibs === 1 ? '1/6' : '1/3', _itT('frUtEqual'), 'frRoleUtSib');
    }

    // 8. Full & Paternal Siblings + Grandfather (Zayd ibn Thabit in Shafi'i / Maliki / Hanbali vs Hanafi blocking)
    let sibsHandledByGf = false;
    let uncleBlocked = false;
    const allSibsBlocked = father || hasMaleDesc || (effGf && m === 'hanafi');
    if (allSibsBlocked) {
      _blk(_itT('frBrothers'), brothers); _blk(_itT('frSisters'), sisters);
      _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
      if (effGf) {
        if (hasMaleDesc) addRow('grandFather', 1, 1 / 6, false, _itT('frGrandFather'), '1/6', _itT('frFixedLbl'), '');
        else if (hasFemaleDesc) addRow('grandFather', 1, 1 / 6, true, _itT('frGrandFather'), '1/6+', _itT('frResidueWithD'), '');
        else addRow('grandFather', 1, 0, true, _itT('frGrandFather'), 'Asabah', _itT('frResidueLbl'), '');
      }
      uncleBlocked = true;
    } else if (effGf && m !== 'hanafi') {
      const hasFullOrPat = (brothers + sisters + patBrothers + patSisters) > 0;
      if (!hasFullOrPat) {
        if (hasFemaleDesc) addRow('grandFather', 1, 1 / 6, true, _itT('frGrandFather'), '1/6+', _itT('frResidueWithD'), '');
        else addRow('grandFather', 1, 0, true, _itT('frGrandFather'), 'Asabah', _itT('frResidueLbl'), '');
        uncleBlocked = true;
      } else {
        // Zayd ibn Thabit: Grandfather takes best of Muqasamah (counting full + paternal via Mu'addah!), 1/3 remainder, or 1/6 total!
        sibsHandledByGf = true;
        uncleBlocked = true;
        const fixedBefore = rows.reduce((s, r) => s + r.fixed, 0);
        const remBefore = Math.max(0, 1 - fixedBefore);
        const countAllFull = brothers + sisters;
        const countAllPat = patBrothers + patSisters;
        const useMuaddah = (countAllFull > 0 && countAllPat > 0 && !hasFemaleDesc);
        const gfW = 2;
        const sibW = useMuaddah ? (2 * brothers + sisters + 2 * patBrothers + patSisters) : (brothers > 0 ? 2 * brothers + sisters : (2 * brothers + sisters + 2 * patBrothers + patSisters));
        const optMuq = remBefore * gfW / (gfW + (2 * brothers + sisters + 2 * patBrothers + patSisters));
        const optThirdRem = remBefore / 3;
        const optSixth = 1 / 6;
        const gfShare = Math.max(optSixth, fixedBefore > 1e-9 ? optThirdRem : (1 / 3), optMuq);
        if (useMuaddah) notes.push('frMuaddah');
        notes.push('frMuqasamah');
        if (remBefore <= 1 / 6 + 1e-9) {
          addRow('grandFather', 1, 1 / 6, false, _itT('frGrandFather'), '1/6', _itT('frMuqasamah'), '');
          _blk(_itT('frBrothers'), brothers); _blk(_itT('frSisters'), sisters);
          _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
        } else {
          // Give grandfather his optimal exact share directly, split rest among siblings
          const gfRow = { key: 'grandFather', count: 1, fixed: gfShare, asabah: false, share: gfShare, isSpouse: false, label: _itT('frGrandFather'), fracStr: _toFrac(gfShare), reasonStr: _itT('frMuqasamah'), roleKey: '' };
          rows.push(gfRow);
          let sibRem = Math.max(0, remBefore - gfShare);
          if (hasFemaleDesc && (sisters > 0 || brothers > 0)) {
            if (brothers > 0) {
              const tw = 2 * brothers + sisters;
              addRow('brothers', brothers, sibRem * (2 * brothers / tw), false, _l('frBrothers', brothers), _toFrac(sibRem * (2 * brothers / tw)), _itT('frResidueLbl'), 'frRoleBrother');
              if (sisters > 0) addRow('sisters', sisters, sibRem * (sisters / tw), false, _l('frSisters', sisters), _toFrac(sibRem * (sisters / tw)), _itT('frResidueLbl'), 'frRoleSister');
            } else {
              addRow('sisters', sisters, sibRem, false, _l('frSisters', sisters), _toFrac(sibRem), _itT('frResidueWithD'), 'frRoleSister');
            }
            _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
          } else if (brothers > 0) {
            const tw = 2 * brothers + sisters;
            addRow('brothers', brothers, sibRem * (2 * brothers / tw), false, _l('frBrothers', brothers), _toFrac(sibRem * (2 * brothers / tw)), _itT('frResidueLbl'), 'frRoleBrother');
            if (sisters > 0) addRow('sisters', sisters, sibRem * (sisters / tw), false, _l('frSisters', sisters), _toFrac(sibRem * (sisters / tw)), _itT('frResidueLbl'), 'frRoleSister');
            _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
          } else if (sisters > 0) {
            const fullCap = sisters === 1 ? 1 / 2 : 2 / 3;
            const fullTake = Math.min(sibRem, fullCap);
            addRow('sisters', sisters, fullTake, false, _l('frSisters', sisters), _toFrac(fullTake), _itT('frFixedLbl'), 'frRoleSister');
            const afterFull = Math.max(0, sibRem - fullTake);
            if (afterFull > 1e-9 && (patBrothers > 0 || patSisters > 0)) {
              if (patBrothers > 0) {
                const tw = 2 * patBrothers + patSisters;
                addRow('patBrothers', patBrothers, afterFull * (2 * patBrothers / tw), false, _l('frPatBrothers', patBrothers), _toFrac(afterFull * (2 * patBrothers / tw)), _itT('frResidueLbl'), 'frRolePatBrother');
                if (patSisters > 0) addRow('patSisters', patSisters, afterFull * (patSisters / tw), false, _l('frPatSisters', patSisters), _toFrac(afterFull * (patSisters / tw)), _itT('frResidueLbl'), 'frRolePatSister');
              } else if (sisters === 1) {
                const takePs = Math.min(afterFull, 1 / 6);
                addRow('patSisters', patSisters, takePs, false, _l('frPatSisters', patSisters), _toFrac(takePs), _itT('frComp23'), 'frRolePatSister');
              } else _blk(_itT('frPatSisters'), patSisters);
            } else {
              _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
            }
          } else if (patBrothers > 0) {
            const tw = 2 * patBrothers + patSisters;
            addRow('patBrothers', patBrothers, sibRem * (2 * patBrothers / tw), false, _l('frPatBrothers', patBrothers), _toFrac(sibRem * (2 * patBrothers / tw)), _itT('frResidueLbl'), 'frRolePatBrother');
            if (patSisters > 0) addRow('patSisters', patSisters, sibRem * (patSisters / tw), false, _l('frPatSisters', patSisters), _toFrac(sibRem * (patSisters / tw)), _itT('frResidueLbl'), 'frRolePatSister');
          } else if (patSisters > 0) {
            const pCap = patSisters === 1 ? 1 / 2 : 2 / 3;
            const pTake = Math.min(sibRem, pCap);
            addRow('patSisters', patSisters, pTake, false, _l('frPatSisters', patSisters), _toFrac(pTake), _itT('frFixedLbl'), 'frRolePatSister');
          }
        }
      }
    } else if (brothers > 0 || sisters > 0 || patBrothers > 0 || patSisters > 0) {
      if (hasFemaleDesc && brothers === 0 && sisters > 0) {
        addRow('sisters', sisters, 0, true, _l('frSisters', sisters), 'Asabah', _itT('frResidueWithD'), 'frRoleSister');
        _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
        uncleBlocked = true;
      } else if (hasFemaleDesc && brothers === 0 && sisters === 0 && patBrothers === 0 && patSisters > 0) {
        addRow('patSisters', patSisters, 0, true, _l('frPatSisters', patSisters), 'Asabah', _itT('frResidueWithD'), 'frRolePatSister');
        uncleBlocked = true;
      } else if (brothers > 0) {
        addRow('brothers', brothers, 0, true, _l('frBrothers', brothers), 'Asabah', _itT('frResidueLbl'), 'frRoleBrother');
        if (sisters > 0) addRow('sisters', sisters, 0, true, _l('frSisters', sisters), 'Asabah', _itT('frResidueLbl'), 'frRoleSister');
        _blk(_itT('frPatBrothers'), patBrothers); _blk(_itT('frPatSisters'), patSisters);
        uncleBlocked = true;
      } else if (sisters > 0) {
        addRow('sisters', sisters, sisters === 1 ? 1 / 2 : 2 / 3, false, _l('frSisters', sisters), sisters === 1 ? '1/2' : '2/3', _itT('frFixedLbl'), 'frRoleSister');
        if (patBrothers > 0) {
          addRow('patBrothers', patBrothers, 0, true, _l('frPatBrothers', patBrothers), 'Asabah', _itT('frResidueLbl'), 'frRolePatBrother');
          if (patSisters > 0) addRow('patSisters', patSisters, 0, true, _l('frPatSisters', patSisters), 'Asabah', _itT('frResidueLbl'), 'frRolePatSister');
          uncleBlocked = true;
        } else if (patSisters > 0) {
          if (sisters === 1) addRow('patSisters', patSisters, 1 / 6, false, _l('frPatSisters', patSisters), '1/6', _itT('frComp23'), 'frRolePatSister');
          else _blk(_itT('frPatSisters'), patSisters);
        }
      } else if (patBrothers > 0) {
        addRow('patBrothers', patBrothers, 0, true, _l('frPatBrothers', patBrothers), 'Asabah', _itT('frResidueLbl'), 'frRolePatBrother');
        if (patSisters > 0) addRow('patSisters', patSisters, 0, true, _l('frPatSisters', patSisters), 'Asabah', _itT('frResidueLbl'), 'frRolePatSister');
        uncleBlocked = true;
      } else if (patSisters > 0) {
        addRow('patSisters', patSisters, patSisters === 1 ? 1 / 2 : 2 / 3, false, _l('frPatSisters', patSisters), patSisters === 1 ? '1/2' : '2/3', _itT('frFixedLbl'), 'frRolePatSister');
      }
    }

    // 9. Full Paternal Uncle (fallback agnatic residuary)
    if (paternalUncle > 0) {
      if (uncleBlocked || father || effGf || hasMaleDesc || brothers > 0 || patBrothers > 0) _blk(_itT('frPaternalUncle'), paternalUncle);
      else addRow('paternalUncle', paternalUncle, 0, true, _l('frPaternalUncle', paternalUncle), 'Asabah', _itT('frResidueLbl'), '');
    }

    if (!rows.length) return { rows: [], blocked, notes: ['frNoHeirs'], totalFrac: 0, baytAlMal: 0, awl: false, radd: false, hasBloodRemainder: false, asl: 1, aslTag: '—' };

    const fixedSum = rows.reduce((s, r) => s + r.fixed, 0);
    const asabahRows = rows.filter(r => r.asabah);
    const bloodHeirs0 = rows.filter(r => !r.isSpouse);
    const hasBloodRemainder = !sibsHandledByGf && (fixedSum < 1 - 1e-9) && asabahRows.length === 0 && bloodHeirs0.length > 0;
    let awl = false, radd = false, baytAlMal = 0;

    if (fixedSum > 1 + 1e-9) {
      awl = true; notes.push('frAwlApplied');
      rows.forEach(r => { r.share = r.fixed / fixedSum; });
    } else {
      const rem = Math.max(0, 1 - fixedSum);
      if (rem > 1e-9 && asabahRows.length > 0) {
        const w = (r) => (r.key === 'sons' || r.key === 'sonSons' || r.key === 'brothers' || r.key === 'patBrothers') ? 2 * r.count : r.count;
        const totalW = asabahRows.reduce((s, r) => s + w(r), 0);
        asabahRows.forEach(r => { r.share = r.fixed + rem * (w(r) / totalW); });
      } else if (rem > 1e-9) {
        const allowRadd = (m === 'hanafi' || m === 'hanbali') || (m === 'shafii' && shafiiMutaakhkhirin);
        if (allowRadd && bloodHeirs0.length > 0) {
          radd = true; notes.push('frRaddApplied');
          const bSum = bloodHeirs0.reduce((s, r) => s + r.fixed, 0);
          bloodHeirs0.forEach(r => { r.share = r.fixed + rem * (r.fixed / bSum); });
        } else { baytAlMal = rem; notes.push('frBaytAlMal'); }
      }
    }

    // Compute exact Asl al-Mas'alah (common denominator from final shares)
    let asl = 1;
    rows.forEach(r => {
      const fStr = _toFrac(r.share, 360);
      r.finalFrac = fStr;
      const d = fStr.includes('/') ? Number(fStr.split('/')[1]) : 1;
      if (d > 0 && d <= 360) asl = _lcm(asl, d);
    });
    if (asl > 360) asl = 0;
    const totalFrac = rows.reduce((s, r) => s + r.share, 0);
    rows.forEach(r => {
      r.pct = r.share * 100;
      r.perPersonPct = r.count > 0 ? r.pct / r.count : 0;
      r.amount = estate > 0 ? estate * r.share : 0;
      r.perPersonAmt = r.count > 0 ? r.amount / r.count : 0;
      if (asl > 0) {
        const sahm = Math.round(r.share * asl);
        r.fracStr = `${sahm}/${asl}` + (r.fracStr && r.fracStr !== `${sahm}/${asl}` && !r.fracStr.includes('/') ? ` (${r.fracStr})` : '');
      } else if (!r.fracStr) {
        r.fracStr = r.finalFrac;
      }
    });
    const aslTag = asl > 0 ? `${asl}${awl ? ' (Awl)' : radd ? ' (Radd)' : ''}` : '—';
    return { rows, blocked, notes, totalFrac, baytAlMal, awl, radd, hasBloodRemainder, asl, aslTag };
  }
  window._computeFaraid = _computeFaraid;

  // === HAWL REMINDER HOOK ===
  function _getHawlState() {
    const def = { enabled: false, hm: 9, hd: 1, label: 'Annual Zakat', pick: 'anchor' };
    return { ...def, ...(_getJson('dheen_hawl_v1', def) || {}) };
  }
  // Exact Hijri target-to-today countdown (uses mean synodic month 29.530588853 to eliminate +354 integer drift!)
  function _hijriOrdinal(hy, hm, hd) {
    return (Number(hy) * 12 + (Number(hm) - 1)) * 29.530588853 + Number(hd);
  }
  function _daysUntilHijri(curH, targetHm, targetHd) {
    if (!curH) return 999;
    const nowOrd = _hijriOrdinal(curH.hy, curH.hm, curH.hd);
    let candOrd = _hijriOrdinal(curH.hy, Number(targetHm) || 9, Number(targetHd) || 1);
    if (candOrd < nowOrd - 0.5) candOrd = _hijriOrdinal(curH.hy + 1, Number(targetHm) || 9, Number(targetHd) || 1);
    return Math.max(0, Math.round(candOrd - nowOrd));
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

  // === FAMILY KHATAM STATE HELPERS (committed on Done / Sheri) ===
  window._getKhatamState = function () {
    const raw = _getJson('dheen_khatam_v1', {}) || {};
    const names = (raw.names && typeof raw.names === 'object') ? { ...raw.names } : {};
    const done = (raw.done && typeof raw.done === 'object') ? { ...raw.done } : {};
    const namedCnt = Array.from({ length: 30 }, (_, i) => String(names[i + 1] || '').trim()).filter(Boolean).length;
    const enabled = (typeof raw.enabled === 'boolean') ? raw.enabled : (namedCnt > 0);
    return { label: String(raw.label || ''), names, done, enabled };
  };
  window._getKhatamNamedJuz = function (khObj) {
    const kh = khObj || window._getKhatamState();
    const out = [];
    for (let j = 1; j <= 30; j++) {
      const name = String((kh.names && kh.names[j]) || '').trim();
      if (name) out.push({ j, name, done: !!(kh.done && kh.done[j]) });
    }
    return out;
  };
  window._getKhatamPendingCount = function () {
    const kh = window._getKhatamState();
    if (!kh.enabled) return 0;
    return window._getKhatamNamedJuz(kh).filter(x => !x.done).length;
  };
  window._getKhatamDoneCount = function () {
    const kh = window._khatamDraft || window._getKhatamState();
    return Array.from({ length: 30 }, (_, i) => !!(kh && kh.done && kh.done[i + 1])).filter(Boolean).length;
  };
  window._startKhatamDraft = function () {
    const s = window._getKhatamState();
    window._khatamDraft = { label: s.label, names: { ...s.names }, done: { ...s.done }, enabled: s.enabled, _dirty: false };
    return window._khatamDraft;
  };
  window._discardKhatamDraft = function () {
    window._khatamDraft = null;
  };
  window._commitKhatamDraft = function () {
    const d = window._khatamDraft;
    if (!d) return { changed: false, enabled: window._getKhatamState().enabled, pendingCount: window._getKhatamPendingCount(), namedCount: 0 };
    const cleanNames = {};
    const cleanDone = {};
    let namedCount = 0;
    let pendingCount = 0;
    for (let j = 1; j <= 30; j++) {
      const nm = String((d.names && d.names[j]) || '').trim();
      if (nm) {
        cleanNames[j] = nm;
        namedCount++;
        if (d.done && d.done[j]) cleanDone[j] = true;
        else pendingCount++;
      }
    }
    const enabled = namedCount > 0;
    const prev = window._getKhatamState();
    const changed = !!d._dirty || prev.enabled !== enabled || prev.label !== String(d.label || '').trim() || JSON.stringify(prev.names) !== JSON.stringify(cleanNames);
    _setJson('dheen_khatam_v1', { label: String(d.label || '').trim(), names: cleanNames, done: cleanDone, enabled });
    window._khatamDraft = null;
    try { if (typeof updateNotificationBellBadge === 'function') updateNotificationBellBadge(); } catch (e) {}
    return { changed, enabled, namedCount, pendingCount };
  };
  window._completeKhatamJuz = function (j) {
    const idx = parseInt(j, 10);
    if (!idx || idx < 1 || idx > 30) return;
    const kh = window._getKhatamState();
    kh.done[idx] = true;
    _setJson('dheen_khatam_v1', kh);
    if (typeof showAppToast === 'function') showAppToast(_itT('khCompletedToast', { j: idx }));
    try { if (typeof updateNotificationBellBadge === 'function') updateNotificationBellBadge(); } catch (e) {}
    if (typeof refreshTrackerViewIfOpen === 'function') refreshTrackerViewIfOpen();
  };
  window._renderFxButtonHtml = function () {
    return `<button type="button" class="it-fx-btn" onclick="if(typeof window._switchZakatSection==='function') window._switchZakatSection('fx','pick'); else if(typeof openZakatCalculatorModal==='function') openZakatCalculatorModal('fx');"><i data-lucide="arrow-left-right" style="width:14px;height:14px;"></i><span>${_itT('zkFxBtn')}</span></button>`;
  };

  // === DETAILED KITAB & MODERN RULES ACCORDION (100% PURE MADHHAB) ===
  window._renderDetailedKitabModernRulesHtml = function (madhab) {
    const m = madhab || _madhab();
    const suf = m === 'hanafi' ? 'ha' : (m === 'maliki' ? 'ma' : (m === 'hanbali' ? 'hb' : 'sh'));
    const sections = [
      ['kmA_T', _itT('kmA_B_' + suf)],
      ['kmB_T', _itT('kmB_B_' + suf)],
      ['kmC_T', _itT('kmC_B')],
      ['kmD_T', _itT('kmD_B')],
      ['kmE_T', _itT('kmE_B_' + suf)],
      ['kmF_T', _itT('kmF_' + suf) + '\n' + _itT('kmF_mod_' + suf)],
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

  // === 1. CALCULATOR HOME MENU (Core + Travel & Worship + Family & Finance + Modern & Future Fiqh — searchable!) ===
  window._renderCalcMenuPanel = function (scrEl, ftrEl, onSelectOption, doneLbl) {
    if (typeof window._renderFullCalcMenu === 'function') {
      window._renderFullCalcMenu(scrEl, ftrEl, onSelectOption, doneLbl);
      return;
    }
    const opts = [
      ['fitr', 'wheat', '', 'cmOptFitrT', 'cmOptFitrS'],
      ['annual', 'wallet', '', 'cmOptAnnualT', 'cmOptAnnualS'],
      ['fidyah', 'utensils', 'is-gold', 'cmOptFidyahT', 'cmOptFidyahS'],
      ['kaffarah', 'scale', 'is-rose', 'cmOptKaffT', 'cmOptKaffS'],
      ['dam', 'flame', 'is-rose', 'cmOptDamT', 'cmOptDamS'],
      ['hawl', 'calendar-clock', 'is-gold', 'cmOptHawlT', 'cmOptHawlS'],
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
    ftrEl.innerHTML = '';
    scrEl.querySelectorAll('[data-cmopt]').forEach(b => {
      b.onclick = () => onSelectOption(b.dataset.cmopt);
    });
  };

  function _nonNegInt(v, maxVal) {
    const n = parseInt(v, 10);
    if (isNaN(n)) return 0;
    return Math.max(0, maxVal !== undefined ? Math.min(maxVal, n) : n);
  }

  // === 2. FITR PICK / EXPLAIN STEP (role-based, madhhab-specific, zero-friendly counts!) ===
  window._getFitrSelection = function () {
    const def = { role: 'man', picks: { self: true }, counts: { wives: 1, kids: 1, parents: 1, newborn: 1 } };
    const v2 = _getJson('dheen_fitr_picks_v2', null);
    if (v2 && v2.picks && typeof v2.picks === 'object') {
      const role = ['man', 'wife', 'single'].includes(v2.role) ? v2.role : 'man';
      const rawC = v2.counts || {};
      const counts = {
        wives: rawC.wives !== undefined ? _nonNegInt(rawC.wives, 4) : (rawC.spouse !== undefined ? _nonNegInt(rawC.spouse, 4) : 1),
        kids: rawC.kids !== undefined ? _nonNegInt(rawC.kids, 20) : 1,
        parents: rawC.parents !== undefined ? _nonNegInt(rawC.parents, 20) : 1,
        newborn: rawC.newborn !== undefined ? _nonNegInt(rawC.newborn, 10) : 1
      };
      const picks = { ...v2.picks };
      if (role === 'man') delete picks.husband;
      else if (role === 'wife') { delete picks.wives; delete picks.parents; delete picks.newborn; }
      else { delete picks.wives; delete picks.husband; }
      return { role, picks, counts };
    }
    return def;
  };
  window._saveFitrSelection = function (sel) {
    _setJson('dheen_fitr_picks_v2', sel);
  };
  window._computeFitrTotalPeople = function (sel) {
    const s = sel || window._getFitrSelection();
    const role = s.role || 'man', p = s.picks || {}, c = s.counts || {};
    let tot = p.self ? 1 : 0;
    if (role === 'man' && p.wives) tot += _nonNegInt(c.wives, 4);
    if (role === 'wife' && p.husband) tot += 1;
    if (p.kids) tot += _nonNegInt(c.kids, 20);
    if (role !== 'wife' && p.parents) tot += _nonNegInt(c.parents, 20);
    if (role !== 'wife' && p.newborn) tot += _nonNegInt(c.newborn, 10);
    return Math.max(0, tot);
  };
  window._renderFitrPickPanel = function (scrEl, ftrEl, onBackMenu, onContinue) {
    const mId = _madhab();
    const sel = window._getFitrSelection();
    const st = sel.picks;
    const role = sel.role || 'man';
    const ruleKey = mId === 'hanafi' ? 'fitrRuleHa' : mId === 'maliki' ? 'fitrRuleMa' : mId === 'hanbali' ? 'fitrRuleHb' : 'fitrRuleSh';
    const items = [];
    if (role === 'man') {
      items.push(['self', _itT('fitrP_self'), '']);
      items.push(['wives', _itT('fitrP_wife'), mId === 'hanafi' ? _itT('fitrP_wifeHaNote') : '']);
      items.push(['kids', _itT('fitrP_kids'), '']);
      items.push(['parents', _itT('fitrP_parents'), mId === 'hanafi' ? _itT('fitrP_parentsHaNote') : '']);
      items.push(['newborn', _itT('fitrP_newborn'), '']);
    } else if (role === 'wife') {
      items.push(['self', _itT(mId === 'hanafi' ? 'fitrP_selfWifeHa' : 'fitrP_selfWifeSh'), '']);
      items.push(['husband', _itT('fitrP_husbandOpt'), '']);
      items.push(['kids', _itT('fitrP_kids'), '']);
    } else {
      items.push(['self', _itT('fitrP_self'), '']);
      items.push(['kids', _itT('fitrP_kids'), '']);
      items.push(['parents', _itT('fitrP_parents'), mId === 'hanafi' ? _itT('fitrP_parentsHaNote') : '']);
      items.push(['newborn', _itT('fitrP_newborn'), '']);
    }
    const cnt = () => items.filter(([k]) => !!st[k]).length;
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
      ${_introDetHtml('fitrIntroT', _itT('fitrIntroB'))}
      <div class="zk-group" style="padding:10px 11px;">
        <div class="zk-field">
          <label>${_itT('fitrRoleLbl')}</label>
          <div style="display:flex;flex-direction:column;gap:5px;">
            <button type="button" class="zk-pill ${role === 'man' ? 'active' : ''}" data-ftrole="man" style="text-align:left;padding:8px 10px;">${_itT('fitrRoleMan')}</button>
            <button type="button" class="zk-pill ${role === 'wife' ? 'active' : ''}" data-ftrole="wife" style="text-align:left;padding:8px 10px;">${_itT('fitrRoleWife')}</button>
            <button type="button" class="zk-pill ${role === 'single' ? 'active' : ''}" data-ftrole="single" style="text-align:left;padding:8px 10px;">${_itT('fitrRoleSingle')}</button>
          </div>
        </div>
      </div>
      <details class="zk-details"><summary><span>${_itT('tRulesSrcBtn')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT(ruleKey)}</div></div></details>
      ${_termsBoxHtml('fitr')}
      <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('fitrPickT')}</h4></div>
      <div class="zk-list">${items.map(([k, title, desc]) => _pickRowHtml(k, !!st[k], title, desc, 'data-ftpk')).join('')}</div>
      <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
    ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
    scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
    scrEl.querySelectorAll('[data-ftrole]').forEach(b => {
      b.onclick = () => {
        const nextRole = b.dataset.ftrole;
        sel.role = nextRole;
        sel.picks = { self: nextRole !== 'wife' || mId === 'hanafi' };
        if (nextRole === 'man') sel.picks.wives = true;
        window._saveFitrSelection(sel);
        window._renderFitrPickPanel(scrEl, ftrEl, onBackMenu, onContinue);
      };
    });
    _bindPickList(scrEl, 'data-ftpk', st, () => {
      window._saveFitrSelection(sel);
      const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
      if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
      if (err) err.style.display = c === 0 ? 'block' : 'none';
    });
    ftrEl.querySelector('#cm-cont').onclick = () => {
      if (cnt() > 0) {
        window._saveFitrSelection(sel);
        onContinue(window._computeFitrTotalPeople(sel));
      }
    };
  };

  // === 3. STANDALONE FIDYAH FLOW (pick -> calc, pure 4-madhhab Sunni fiqh + multi-Ramadan delay + bf/preg split + muttasil!) ===
  window._renderFidyahFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const suf = mId === 'hanafi' ? 'ha' : (mId === 'maliki' ? 'ma' : (mId === 'hanbali' ? 'hb' : 'sh'));
    const st = { picks: { perm: true }, daysPerm: 1, daysPreg: 1, daysBf: 1, fearMode: 'baby', daysDelay: 1, yearsDelay: 1, delayRows: null, daysDec: 1, muddKg: 0.675, price: '', hanafiGrain: 'wheat', ...(_getJson('dheen_fidyah_v2', {}) || {}) };
    st.picks = st.picks || {};
    if (!Array.isArray(st.delayRows) || !st.delayRows.length) {
      st.delayRows = [{ d: _nonNegInt(st.daysDelay, 3650), y: Math.max(1, _nonNegInt(st.yearsDelay, 40) || 1) }];
    }
    const isSh = (mId === 'shafii');
    const isHa = (mId === 'hanafi');
    const isMa = (mId === 'maliki');
    const validKeys = ['perm', 'preg', 'bf', 'delay', 'dec', 'muttasil', 'temp'];
    const firstActive = validKeys.find(k => !!st.picks[k]) || 'perm';
    st.picks = { [firstActive]: true };
    if (step === 'pick') {
      const items = [
        ['perm', 'fidC_perm', 'fidC_permD'],
        ['preg', 'fidC_preg', 'fidC_pregD_' + suf],
        ['bf', 'fidC_bf', 'fidC_bfD_' + suf],
        ['delay', 'fidC_delay', isSh ? 'fidC_delayD_sh' : ('fidC_delayD_' + suf)],
        ['dec', 'fidC_dec', 'fidC_decD'],
        ['muttasil', 'fidC_muttasil', 'fidC_muttasilD'],
        ['temp', 'fidC_temp', 'fidC_tempD']
      ];
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        ${_introDetHtml('fidIntroT', _itT('fidIntroB'))}
        ${_termsBoxHtml('fidyah')}
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('fidPickT')}</h4><p class="zk-step-sub" style="margin-top:3px;">${_itT('fidPickOneHint')}</p></div>
        <div class="zk-list">${items.map(([k, tk, dk]) => _pickRowHtml(k, !!st.picks[k], _itT(tk), _itT(dk), 'data-fdpk')).join('')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont"><span>${_itT('cmContinue')}</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      _bindPickList(scrEl, 'data-fdpk', st.picks, () => {
        _setJson('dheen_fidyah_v2', st);
      }, true);
      ftrEl.querySelector('#cm-cont').onclick = () => onSetStep('calc');
      return;
    }
    const p = st.picks;
    const isFearSelf = (p.preg || p.bf) && !isHa && st.fearMode === 'self';
    // Exact classical Sunni fiqh:
    // - Hanafi: NO Fidyah for pregnancy, breastfeeding, or delayed Qaza.
    // - Maliki: Pregnancy = Qaza only; Breastfeeding fearing for baby = Qaza + 1 Mudd/day.
    // - Shafi'i / Hanbali: Pregnancy or Breastfeeding fearing for self/both = Qaza only; fearing for baby ONLY = Qaza + 1 Mudd/day.
    // - Muttasil (continuous illness with no chance to make up) = 0 Fidyah across ALL 4 madhhabs (even from estate!).
    const isQazaOnly = !!p.temp || !!p.muttasil ||
      (isHa && (!!p.preg || !!p.bf || !!p.delay)) ||
      (isMa && !!p.preg) ||
      ((p.preg || p.bf) && !isHa && !(isMa && p.preg) && isFearSelf);
    const drawRes = () => {
      const box = scrEl.querySelector('#it-fd-res'); if (!box) return;
      const qMsg = p.muttasil ? _itT('fidMuttasilMsg')
        : p.temp ? _itT('fidNoDueMsg')
        : (p.preg ? _itT('fidC_pregD_' + suf) : p.bf ? _itT('fidC_bfD_' + suf) : _itT('fidC_delayD_ha'));
      if (isQazaOnly) {
        box.innerHTML = `<div class="zk-summary-head">${_madhabCap(mId)}</div><div class="zk-res-row"><span>${qMsg}</span></div>`;
        return;
      }
      const _maOldMandubNote = (isMa && p.perm) ? `<div class="zk-hint" style="color:#fde047;">${_itT('fidMalikiMandubNote')}</div>` : '';
      const _hbGuardianNote = (mId === 'hanbali' && (p.preg || p.bf) && !isFearSelf) ? `<div class="zk-hint" style="color:#fde047;">${_itT('fidHanbaliGuardianNote')}</div>` : '';
      const _shNoTajilNote = (isSh && p.perm) ? `<div class="zk-hint" style="color:var(--zk-sum-muted);">${_itT('fidShafiiNoTajilNote')}</div>` : '';
      const _haTajilOkNote = (isHa && p.perm) ? `<div class="zk-hint" style="color:var(--zk-sum-muted);">${_itT('fidHanafiTajilOkNote')}</div>` : '';
      const _pbDelayYrs = (isSh && (p.preg || p.bf) && !isFearSelf) ? _nonNegInt(st.pbDelayYrs, 40) : 0;
      const dPerm = p.perm ? _computeFidyah(mId, _nonNegInt(st.daysPerm, 3650), 0, st.muddKg, st.price, st.hanafiGrain) : null;
      const dPreg = (p.preg && !isHa && !isMa) ? _computeFidyah(mId, _nonNegInt(st.daysPreg, 365), _pbDelayYrs, st.muddKg, st.price, st.hanafiGrain) : null;
      const dBf = (p.bf && !isHa) ? _computeFidyah(mId, _nonNegInt(st.daysBf, 365), _pbDelayYrs, st.muddKg, st.price, st.hanafiGrain) : null;
      let delayKg = 0, delayM = 0, delaySub = '';
      if (p.delay && !isHa) {
        if (isSh) {
          const lines = [];
          st.delayRows.forEach(rw => {
            const dN = _nonNegInt(rw.d, 3650), yN = Math.max(1, _nonNegInt(rw.y, 40) || 1);
            const sub = _computeFidyah('shafii', dN, Math.max(0, yN - 1), st.muddKg, st.price, st.hanafiGrain);
            delayKg += sub.totalKg; delayM += (sub.totalMudds || 0);
            if (dN > 0) lines.push(_itT('fidDelaySubFmt', { d: dN, y: yN, m: sub.totalMudds }));
          });
          delaySub = lines.join(' • ');
        } else {
          const sub = _computeFidyah(mId, _nonNegInt(st.daysDelay, 3650), 0, st.muddKg, st.price, st.hanafiGrain);
          delayKg = sub.totalKg; delayM = sub.totalMudds || 0;
        }
      }
      const dDec = p.dec ? _computeFidyah(mId, _nonNegInt(st.daysDec, 3650), 0, st.muddKg, st.price, st.hanafiGrain) : null;
      const totKg = (dPerm ? dPerm.totalKg : 0) + (dPreg ? dPreg.totalKg : 0) + (dBf ? dBf.totalKg : 0) + delayKg + (dDec ? dDec.totalKg : 0);
      const totM = ((dPerm && dPerm.totalMudds) || 0) + ((dPreg && dPreg.totalMudds) || 0) + ((dBf && dBf.totalMudds) || 0) + delayM + ((dDec && dDec.totalMudds) || 0);
      const price = Math.max(0, Number(st.price) || 0);
      const _fdL = _fmtNum(totKg * 1.15, 1);
      const _fdPerPortion = isHa ? (st.hanafiGrain === 'dates' ? 3.5 : 1.75) : (Number(st.muddKg) || 0.675);
      const _fdN = Math.max(1, isHa ? Math.round(totKg / _fdPerPortion) : totM);
      const _fdSplitTxt = _itT(isHa ? 'fdSplitHaFmt' : 'fdSplitFmt', { each: _fmtNum(_fdPerPortion, 3), tot: _fmtNum(totKg, 3), n: _fdN });
      const fdItems = [];
      if (totKg > 0) {
        if (isHa) {
          const _haOpts = [
            { tag: _itT('fgOptionFmt', { n: 1 }), text: _itT(st.hanafiGrain === 'dates' ? 'fgHaDatesFmt' : 'fgHaWheatFmt', { kg: _fmtNum(totKg, 3) }) },
            { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT('fgMealsOpt', { d: _fdN }) }
          ];
          if (price > 0) _haOpts.push({ tag: _itT('fgOptionFmt', { n: 3 }), text: _itT('fgCashOptFmt', { v: _fmtNum(totKg * price), cur: _itT('fgLocalCur') }) });
          fdItems.push({
            title: _itT('finalGiveGrain'),
            mode: 'or',
            options: _haOpts,
            notes: [_itT('fgSplitInsideFmt', { txt: _fdSplitTxt }), ...(price <= 0 ? [_itT('fgFidyahHaSpec', { kg: _fmtNum(totKg, 3) })] : [])]
          });
        } else {
          fdItems.push({
            title: _itT('finalGiveGrain'),
            mode: 'single',
            value: _itT('fgFidyahMuddSpec', { m: totM, kg: _fmtNum(totKg, 3), l: _fdL }),
            notes: [
              _itT('fgSplitInsideFmt', { txt: _fdSplitTxt }),
              price > 0
                ? { text: _itT('fgBuyCostNoCashNote', { v: _fmtNum(totKg * price), cur: _itT('fgLocalCur') }), warn: true }
                : { text: _itT('fgNoCashHere'), warn: true }
            ]
          });
        }
      }
      box.innerHTML = `
        <div class="zk-summary-head">${_madhabCap(mId)}</div>
        <div class="zk-res-row"><span>${_itT('fidTotalGrain')}</span><span class="zk-res-big">${_fmtNum(totKg, 3)} kg</span></div>
        ${_maOldMandubNote}${_hbGuardianNote}${_shNoTajilNote}${_haTajilOkNote}
        ${delaySub ? `<div class="zk-hint" style="color:var(--zk-sum-muted);">${delaySub}</div>` : ''}
        ${(price > 0 && isHa) ? `<div class="zk-res-row is-stacked"><span>${_itT('fidEstValue')}</span><span>${_fmtNum(totKg * price)} — ${_itT('fgLocalCur')}</span></div>` : ''}
        ${_finalGiveHtml(fdItems)}`;
    };
    const fields = [];
    if ((p.preg && !isHa && !isMa) || (p.bf && !isHa)) {
      fields.push(`<div class="zk-field"><label>${_itT('fidFearLbl')}</label><div class="zk-seg-sm"><button type="button" class="zk-pill ${st.fearMode !== 'self' ? 'active' : ''}" data-ffear="baby">${_itT('fidFearBaby')}</button><button type="button" class="zk-pill ${st.fearMode === 'self' ? 'active' : ''}" data-ffear="self">${_itT('fidFearSelf')}</button></div></div>`);
    }
    if (p.perm) fields.push(`<div class="zk-field"><label>${_itT('fidDaysPerm')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysPerm" value="${st.daysPerm}"></div>`);
    if (p.preg && !isHa && !isMa && !isFearSelf) fields.push(`<div class="zk-field"><label>${_itT('fidDaysPreg')}</label><input type="number" min="0" max="365" class="zk-input" data-fdi="daysPreg" value="${st.daysPreg}"></div>`);
    if (p.bf && !isHa && !isFearSelf) fields.push(`<div class="zk-field"><label>${_itT('fidDaysBf')}</label><input type="number" min="0" max="365" class="zk-input" data-fdi="daysBf" value="${st.daysBf}"></div>`);
    if (isSh && (p.preg || p.bf) && !isFearSelf) fields.push(`<div class="zk-field"><label>${_itT('fidPbDelayLbl')}</label><input type="number" min="0" max="40" class="zk-input" data-fdi="pbDelayYrs" value="${_nonNegInt(st.pbDelayYrs, 40)}"></div>`);
    if (p.delay && !isHa) {
      if (isSh) {
        st.delayRows.forEach((rw, idx) => {
          fields.push(`<div class="zk-grid-2" style="align-items:end;">
            <div class="zk-field"><label>${_itT('fidDaysDelay')} #${idx + 1}</label><input type="number" min="0" max="3650" class="zk-input" data-fdr-d="${idx}" value="${rw.d}"></div>
            <div class="zk-field"><label>${_itT('fidYears')} #${idx + 1}</label><div style="display:flex;gap:5px;align-items:center;"><input type="number" min="1" max="40" class="zk-input" data-fdr-y="${idx}" value="${rw.y}">${st.delayRows.length > 1 ? `<button type="button" class="zk-link-btn" data-fdr-rm="${idx}" style="color:#dc2626;padding:4px 6px;">✕</button>` : ''}</div></div>
          </div>`);
        });
        fields.push(`<button type="button" class="zk-link-btn" id="it-fd-add-yr" style="align-self:flex-start;">${_itT('fidAddYearRow')}</button>`);
      } else {
        fields.push(`<div class="zk-field"><label>${_itT('fidDaysDelay')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysDelay" value="${st.daysDelay}"></div>`);
      }
    }
    if (p.dec) fields.push(`<div class="zk-field"><label>${_itT('fidDaysDec')}</label><input type="number" min="0" max="3650" class="zk-input" data-fdi="daysDec" value="${st.daysDec}"></div>`);
    const qCalloutMsg = p.muttasil ? _itT('fidMuttasilMsg')
      : p.temp ? _itT('fidNoDueMsg')
      : (p.preg ? _itT('fidC_pregD_' + suf) : p.bf ? _itT('fidC_bfD_' + suf) : _itT('fidC_delayD_ha'));
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${fields.length && ((p.preg && !isHa && !isMa) || (p.bf && !isHa)) && isQazaOnly ? `<div class="zk-group">${fields[0]}</div>` : ''}
      ${isQazaOnly ? `<div class="zk-callout">${qCalloutMsg}</div>` : `<div class="zk-group">${fields.join('')}
        ${isHa ? `<div class="zk-seg-sm"><button type="button" class="zk-pill ${st.hanafiGrain !== 'dates' ? 'active' : ''}" data-fhg="wheat">${_itT('fhgWheat')}</button><button type="button" class="zk-pill ${st.hanafiGrain === 'dates' ? 'active' : ''}" data-fhg="dates">${_itT('fhgDates')}</button></div>`
        : `<div class="zk-field"><label>${_itT('fidMuddKg')}</label><div class="zk-seg-sm">${[0.675, 0.70, 0.75].map(v => `<button type="button" class="zk-pill ${Math.abs(Number(st.muddKg) - v) < 0.005 ? 'active' : ''}" data-fmudd="${v}">${v} kg</button>`).join('')}</div></div>`}
        <div class="zk-field"><label>${_itT('fidGrainPrice')}</label><input type="number" step="any" min="0" class="zk-input" data-fdi="price" value="${st.price}" placeholder="0"></div>
      </div>`}
      <div class="zk-summary" id="it-fd-res"></div>
      ${isQazaOnly ? '' : _whoBoxHtml('fdWho_' + suf, false)}`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-fdi]').forEach(el => { el.oninput = () => { st[el.dataset.fdi] = el.value; _setJson('dheen_fidyah_v2', st); drawRes(); }; });
    scrEl.querySelectorAll('[data-ffear]').forEach(b => { b.onclick = () => { st.fearMode = b.dataset.ffear; _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    scrEl.querySelectorAll('[data-fdr-d]').forEach(el => { el.oninput = () => { const i = Number(el.dataset.fdrD); st.delayRows[i].d = _nonNegInt(el.value, 3650); _setJson('dheen_fidyah_v2', st); drawRes(); }; });
    scrEl.querySelectorAll('[data-fdr-y]').forEach(el => { el.oninput = () => { const i = Number(el.dataset.fdrY); st.delayRows[i].y = Math.max(1, _nonNegInt(el.value, 40) || 1); _setJson('dheen_fidyah_v2', st); drawRes(); }; });
    scrEl.querySelectorAll('[data-fdr-rm]').forEach(b => { b.onclick = () => { st.delayRows.splice(Number(b.dataset.fdrRm), 1); _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    const addYr = scrEl.querySelector('#it-fd-add-yr');
    if (addYr) addYr.onclick = () => { st.delayRows.push({ d: 1, y: 1 }); _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); };
    scrEl.querySelectorAll('[data-fhg]').forEach(b => { b.onclick = () => { st.hanafiGrain = b.dataset.fhg; _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    scrEl.querySelectorAll('[data-fmudd]').forEach(b => { b.onclick = () => { st.muddKg = Number(b.dataset.fmudd); _setJson('dheen_fidyah_v2', st); window._renderFidyahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    drawRes();
  };

  // === 4. STANDALONE KAFFARAH FLOW (pick -> calc, pure 4-madhhab Sunni fiqh + Ghamus/Laghv/Nadhr + Hayd/Eid continuity!) ===
  window._renderKaffarahFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const suf = mId === 'hanafi' ? 'ha' : (mId === 'maliki' ? 'ma' : (mId === 'hanbali' ? 'hb' : 'sh'));
    const isShHb = (mId === 'shafii' || mId === 'hanbali');
    const st = { picks: { oath: true }, nSex: 1, nEat: 1, nOath: 1, nGhamus: 1, nNadhr: 1, muddKg: 0.675, price: '', ...(_getJson('dheen_kaff_v2', {}) || {}) };
    st.picks = st.picks || {};
    if (step === 'pick') {
      const items = [
        ['sex', 'kaffC_sex', ''],
        ['eat', 'kaffC_eat', 'kaffC_eatD_' + suf],
        ['oath', 'kaffC_oath', ''],
        ['ghamus', 'kaffC_ghamus', 'kaffC_ghamusD_' + suf],
        ['laghv', 'kaffC_laghv', 'kaffC_laghvD'],
        ['nadhr', 'kaffC_nadhr', 'kaffC_nadhrD'],
        ['zihar', 'kaffC_zihar', ''],
        ['qatl', 'kaffC_qatl', 'kaffC_qatlD']
      ];
      const cnt = () => items.filter(([k]) => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        ${_introDetHtml('kaffIntroT', _itT('kaffIntroB'))}
        ${_termsBoxHtml('kaffarah')}
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('kaffPickT')}</h4><p class="zk-step-sub" style="margin-top:3px;">${_itT('kaffOneNote')}</p></div>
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
    const drawRes = () => {
      const perPoorKg = mId === 'hanafi' ? 1.75 : (Number(st.muddKg) || 0.675);
      const box = scrEl.querySelector('#it-kf-res'); if (!box) return;
      const lines = [`<div class="zk-summary-head">${_madhabCap(mId)}</div>`];
      const nSex = p.sex ? _nonNegInt(st.nSex, 100) : 0;
      const nEat = (p.eat && !isShHb) ? _nonNegInt(st.nEat, 100) : 0;
      const ramInc = nSex + nEat;
      if (ramInc > 0) {
        const effKaff = mId === 'hanafi' ? 1 : ramInc;
        const totKgR = _fmtNum(60 * effKaff * perPoorKg, 2);
        const rDet = `${_itT('kfRamWho_' + suf, { kg: _fmtNum(perPoorKg, 3), tot: totKgR })}\n\n${_itT('kaffJimaCond_' + suf)}\n${_itT('kaffHaydNote_' + suf)}${mId === 'hanafi' && ramInc > 1 ? '\n' + _itT('kaffHanafiMergeNote') : ''}`;
        lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('kaffRamRes')} (×${effKaff})</strong><span>${_itT('kaffFast60', { d: 60 * effKaff, n: 60 * effKaff, kg: totKgR })}</span>${_inSumDetHtml('tKaffDetailsBtn', rDet)}</div>`);
      }
      if (p.eat && isShHb) lines.push(`<div class="zk-res-row"><span>${_itT('kaffC_eatD_' + suf)}</span></div>`);
      const oathCnt = (p.oath ? _nonNegInt(st.nOath, 100) : 0) + (p.nadhr ? _nonNegInt(st.nNadhr, 100) : 0) + ((p.ghamus && mId === 'shafii') ? _nonNegInt(st.nGhamus, 100) : 0);
      if (oathCnt > 0) {
        const totKgO = _fmtNum(10 * oathCnt * perPoorKg, 2);
        const _garmentTxt = oathCnt > 1
          ? `${_itT('fgGarmentMultiFmt', { n: 10 * oathCnt, c: oathCnt })}\n${_itT('fgGarmentSpec_' + suf)}`
          : _itT('fgGarmentSpec_' + suf);
        lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('fidKaffOathTitle')} (×${oathCnt})</strong><span>${_itT('kaffOathRes', { n: 10 * oathCnt, kg: totKgO, fd: 3 * oathCnt })}</span>${_inSumDetHtml('tWhoShort', `${_itT('kfOathWho_' + suf, { kg: _fmtNum(perPoorKg, 3), tot: totKgO })}\n\n${_garmentTxt}`)}</div>`);
      }
      if (p.ghamus && mId !== 'shafii') lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:3px;"><strong>${_itT('kaffC_ghamus')}</strong><span>${_itT('kaffC_ghamusD_' + suf)}</span></div>`);
      if (p.laghv) lines.push(`<div class="zk-res-row"><span>${_itT('kaffLaghvRes')}</span></div>`);
      if (p.zihar) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('kaffC_zihar')}</strong>${_inSumDetHtml('tKaffDetailsBtn', `${_itT(mId === 'hanafi' ? 'kfZiharWho_ha' : 'kfZiharWho')}\n\n${_itT('kaffZiharNightWarn')}\n\n${_itT('kaffHaydNote_' + suf)}`)}</div>`);
      if (p.qatl) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;color:#fecdd3;"><strong>${_itT('kaffC_qatl')}</strong><span>${_itT('kaffQatlRes')}</span>${_inSumDetHtml('tKaffDetailsBtn', _itT('kaffHaydNote_' + suf))}</div>`);
      const kfGive = [];
      if (ramInc > 0) {
        const effKaff = mId === 'hanafi' ? 1 : ramInc;
        const totKgR = _fmtNum(60 * effKaff * perPoorKg, 2);
        kfGive.push({
          title: _itT('kaffRamRes'),
          mode: 'order',
          options: [
            { tag: _itT('fgStepFmt', { n: 1 }), text: _itT('fgFast60Consec', { d: 60 * effKaff }) },
            { tag: _itT('fgIfUnableFmt', { n: 2 }), text: _itT(mId === 'hanafi' ? 'fgFeedHaFmt' : 'fgFeedDistinctFmt', { n: 60 * effKaff, kg: totKgR }), fallback: true }
          ]
        });
      }
      if (oathCnt > 0) {
        const totKgO = _fmtNum(10 * oathCnt * perPoorKg, 2);
        kfGive.push({
          title: _itT('fidKaffOathTitle'),
          mode: 'or',
          options: [
            { tag: _itT('fgOptionFmt', { n: 1 }), text: _itT(mId === 'hanafi' ? 'fgFeedHaFmt' : 'fgFeedDistinctFmt', { n: 10 * oathCnt, kg: totKgO }) },
            { tag: _itT('fgOptionFmt', { n: 2 }), text: oathCnt > 1 ? `${_itT('fgGarmentMultiFmt', { n: 10 * oathCnt, c: oathCnt })} — ${_itT('fgGarmentSpec_' + suf)}` : _itT('fgGarmentSpec_' + suf) },
            { tag: _itT('fgIfUnableFmt', { n: 3 }), text: _itT(mId === 'hanafi' || mId === 'hanbali' ? 'fgFast3Consec' : 'fgFast3Any', { d: 3 * oathCnt }), fallback: true }
          ],
          notes: (oathCnt > 1 && mId === 'shafii') ? [_itT('kfShafiiSame10Note', { c: oathCnt })] : []
        });
      }
      if (p.zihar) {
        kfGive.push({
          title: _itT('kaffC_zihar'),
          mode: 'order',
          options: [
            { tag: _itT('fgStepFmt', { n: 1 }), text: _itT('fgFast60Consec', { d: 60 }) },
            { tag: _itT('fgIfUnableFmt', { n: 2 }), text: _itT(mId === 'hanafi' ? 'fgFeedHaFmt' : 'fgFeedDistinctFmt', { n: 60, kg: _fmtNum(60 * perPoorKg, 2) }), fallback: true }
          ],
          notes: [{ text: _itT('kaffZiharNightWarn'), warn: true }]
        });
      }
      if (p.qatl) {
        kfGive.push({
          title: _itT('kaffC_qatl'),
          mode: 'single',
          value: _itT('fgFast60Consec', { d: 60 }),
          notes: [{ text: _itT('kaffQatlNoFeedNote'), warn: true }]
        });
      }
      if (lines.length === 1) lines.push(`<div class="zk-res-row"><span>${_itT('kaffZeroMsg')}</span></div>`);
      box.innerHTML = lines.join('<div class="zk-summary-divider"></div>') + (kfGive.length ? _finalGiveHtml(kfGive) : '');
    };
    const fields = [];
    if (p.sex) fields.push(`<div class="zk-field"><label>${_itT('kaffC_sex')} — ${_itT('kaffCountLbl')}</label><input type="number" min="0" max="100" class="zk-input" data-kfi="nSex" value="${st.nSex}"></div>`);
    if (p.eat && !isShHb) fields.push(`<div class="zk-field"><label>${_itT('kaffC_eat')} — ${_itT('kaffCountLbl')}</label><input type="number" min="0" max="100" class="zk-input" data-kfi="nEat" value="${st.nEat}"></div>`);
    if (p.oath) fields.push(`<div class="zk-field"><label>${_itT('kaffC_oath')} — ${_itT('kaffCountLbl')}</label><input type="number" min="0" max="100" class="zk-input" data-kfi="nOath" value="${st.nOath}"></div>`);
    if (p.ghamus && mId === 'shafii') fields.push(`<div class="zk-field"><label>${_itT('kaffC_ghamus')} — ${_itT('kaffCountLbl')}</label><input type="number" min="0" max="100" class="zk-input" data-kfi="nGhamus" value="${st.nGhamus}"></div>`);
    if (p.nadhr) fields.push(`<div class="zk-field"><label>${_itT('kaffC_nadhr')} — ${_itT('kaffCountLbl')}</label><input type="number" min="0" max="100" class="zk-input" data-kfi="nNadhr" value="${st.nNadhr}"></div>`);
    if (mId !== 'hanafi' && (p.sex || p.oath || p.nadhr || (p.ghamus && mId === 'shafii') || (p.eat && !isShHb))) {
      fields.push(`<div class="zk-field"><label>${_itT('fidMuddKg')}</label><div class="zk-seg-sm">${[0.675, 0.70, 0.75].map(v => `<button type="button" class="zk-pill ${Math.abs(Number(st.muddKg) - v) < 0.005 ? 'active' : ''}" data-kmudd="${v}">${v} kg</button>`).join('')}</div></div>`);
    }
    const ramNoteKey = mId === 'hanafi' ? 'fidKaffRamHanafi' : mId === 'maliki' ? 'fidKaffRamMaliki' : mId === 'hanbali' ? 'fidKaffRamHanbali' : 'fidKaffRamShafii';
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${fields.length ? `<div class="zk-group">${fields.join('')}</div>` : ''}
      <div class="zk-summary" id="it-kf-res"></div>
      <details class="zk-details"><summary><span>${_itT('zkDeepEdgesTitle')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT(mId === 'hanafi' ? 'calcExtraEdgeKaff_ha' : 'calcExtraEdgeKaff')}</div></div></details>`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-kfi]').forEach(el => { el.oninput = () => { st[el.dataset.kfi] = el.value; _setJson('dheen_kaff_v2', st); drawRes(); }; });
    scrEl.querySelectorAll('[data-kmudd]').forEach(b => { b.onclick = () => { st.muddKg = Number(b.dataset.kmudd); _setJson('dheen_kaff_v2', st); window._renderKaffarahFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl); }; });
    drawRes();
  };

  // === 5. STANDALONE HAJJ DAM FLOW (pick -> calc + 1/2/3+ hair/nail + after1 + umrahInt + fawat + hunting exemptions!) ===
  window._renderDamFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const suf = mId === 'hanafi' ? 'ha' : (mId === 'maliki' ? 'ma' : (mId === 'hanbali' ? 'hb' : 'sh'));
    const st = { picks: { tam: true }, nTam: 1, nWajib: 1, nIhram: 1, nBlock: 1, hairCnt: '3', ...(_getJson('dheen_dam_v2', {}) || {}) };
    st.picks = st.picks || {};
    const items = ['tam', 'wajib', 'ihram', 'hunt', 'block', 'inter', 'after1', 'umrahInt', 'fawat'];
    if (st.picks.block && (st.picks.tam || st.picks.wajib || st.picks.inter || st.picks.after1 || st.picks.fawat)) {
      delete st.picks.tam; delete st.picks.wajib; delete st.picks.inter; delete st.picks.after1; delete st.picks.fawat;
    }
    const _mutEx = ['inter', 'after1', 'fawat', 'umrahInt'].filter(k => !!st.picks[k]);
    if (_mutEx.length > 1) {
      _mutEx.slice(1).forEach(k => { delete st.picks[k]; });
    }
    if (step === 'pick') {
      const cnt = () => items.filter(k => !!st.picks[k]).length;
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        ${_introDetHtml('damIntroT', _itT('damIntroB'))}
        ${_termsBoxHtml('dam')}
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('damPickT')}</h4></div>
        <div class="zk-list">${items.map(k => _pickRowHtml(k, !!st.picks[k], _itT('damC_' + k), '', 'data-dmpk')).join('')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      const syncDamRows = () => {
        scrEl.querySelectorAll('[data-dmpk]').forEach(r => {
          const id = r.getAttribute('data-dmpk');
          const on = !!st.picks[id];
          r.classList.toggle('is-on', on);
          r.setAttribute('aria-pressed', String(on));
          const chk = r.querySelector('.zk-chk');
          if (chk) chk.innerHTML = on ? _CHK_SVG : '';
        });
      };
      scrEl.querySelectorAll('[data-dmpk]').forEach(row => {
        row.onclick = () => {
          const id = row.getAttribute('data-dmpk');
          const next = !st.picks[id];
          if (next) {
            st.picks[id] = true;
            let conflicted = false;
            if (id === 'block') {
              ['tam', 'wajib', 'inter', 'after1', 'fawat'].forEach(ck => { if (st.picks[ck]) { delete st.picks[ck]; conflicted = true; } });
            } else if (['tam', 'wajib', 'inter', 'after1', 'fawat'].includes(id) && st.picks.block) {
              delete st.picks.block; conflicted = true;
            }
            if (['inter', 'after1', 'fawat', 'umrahInt'].includes(id)) {
              ['inter', 'after1', 'fawat', 'umrahInt'].forEach(ck => {
                if (ck !== id && st.picks[ck]) { delete st.picks[ck]; conflicted = true; }
              });
            }
            if (conflicted && typeof showAppToast === 'function') showAppToast(_itT('damConflictBlockInter'));
          } else {
            delete st.picks[id];
          }
          syncDamRows();
          _setJson('dheen_dam_v2', st);
          const c = cnt(), btn = ftrEl.querySelector('#cm-cont'), err = scrEl.querySelector('#cm-err');
          if (btn) { btn.disabled = c === 0; btn.innerHTML = `<span>${_itT('cmContinue')} (${c})</span><span aria-hidden="true">→</span>`; }
          if (err) err.style.display = c === 0 ? 'block' : 'none';
        };
      });
      ftrEl.querySelector('#cm-cont').onclick = () => { if (cnt() > 0) onSetStep('calc'); };
      return;
    }
    const p = st.picks;
    const IHRAM_CATS = ['hair', 'nails', 'perfume', 'clothes', 'cover', 'oil'];
    if (!st.ihramCats || typeof st.ihramCats !== 'object') {
      st.ihramCats = (String(st.hairCnt) === '1' || String(st.hairCnt) === '2') ? { hair: true } : { perfume: true };
    }
    if (!st.hairQty) st.hairQty = (String(st.hairCnt) === '1' || String(st.hairCnt) === '2') ? String(st.hairCnt) : '3';
    if (!st.nailQty) st.nailQty = '3';
    const computeIhramTotals = () => {
      let fullN = 0, minorMudds = 0, minorOther = 0;
      const isForgot = !!st.ihForgot;
      IHRAM_CATS.forEach(c => {
        if (!st.ihramCats[c]) return;
        // Shafi'i & Hanbali: forgetting/ignorance exempts Tarafuh (perfume, clothes, head cover, oil) -> 0 dam!
        if (isForgot && (mId === 'shafii' || mId === 'hanbali') && ['perfume', 'clothes', 'cover', 'oil'].includes(c)) return;
        if (c === 'hair') {
          if (String(st.hairQty) === '1' || String(st.hairQty) === '2') { if (mId === 'shafii') minorMudds += Number(st.hairQty); else minorOther += 1; }
          else fullN += 1;
        } else if (c === 'nails') {
          if (String(st.nailQty) === '1' || String(st.nailQty) === '2') { if (mId === 'shafii') minorMudds += Number(st.nailQty); else minorOther += 1; }
          else fullN += 1;
        } else if (c === 'oil' && mId === 'hanafi') {
          minorOther += 1;
        } else {
          fullN += 1;
        }
      });
      return { fullN, minorMudds, minorOther };
    };
    const drawRes = () => {
      const box = scrEl.querySelector('#it-dm-res'); if (!box) return;
      const _dmSpec = _itT('dmSheepSpec_' + suf);
      const lines = [`<div class="zk-summary-head">${_madhabCap(mId)} • ${_itT('cmOptDamT')}</div>`];
      if (p.tam) { const n = _nonNegInt(st.nTam, 50); if (n > 0) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_tam')}</strong><span>${_itT('damR_tam', { n, f: 10 * n, t3: 3 * n, t7: 7 * n, spec: _dmSpec })}</span>${_inSumDetHtml('tDamDetailsBtn', `${_itT('dmWho_tam_' + suf, { spec: _dmSpec })}\n\n${_itT('damTamMissedNote_' + suf)}`)}</div>`); }
      if (p.wajib) {
        const _rm = String(st.ramiCnt || '0');
        if ((_rm === '1' || _rm === '2') && mId === 'shafii') {
          const _rmKg = _rm === '1' ? '0.675–0.75' : '1.35–1.5';
          lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_wajib')} • ${_itT('damRami' + _rm)}</strong><span>${_itT('fgIhramMuddSpec', { m: _rm, kg: _rmKg, l: _fmtNum(Number(_rm) * 0.8, 1) })}</span>${_inSumDetHtml('tDamDetailsBtn', _itT('damRamiNote_' + suf))}</div>`);
        } else if ((_rm === '1' || _rm === '2') && mId !== 'shafii') {
          lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_wajib')} • ${_itT('damRami' + _rm)}</strong><span>${mId === 'hanafi' ? _itT('fgIhramMinorHa', { c: _rm, kg: _fmtNum(Number(_rm) * 1.75, 2) }) : _itT('fgIhramMinorOther', { c: _rm })}</span>${_inSumDetHtml('tDamDetailsBtn', _itT('damRamiNote_' + suf))}</div>`);
        } else {
          const n = _nonNegInt(st.nWajib, 50);
          if (n > 0) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_wajib')}</strong><span>${_itT('damR_wajib', { n, spec: _dmSpec })}</span>${_inSumDetHtml('tDamDetailsBtn', `${_itT('dmWho_wajib')}\n\n${_itT('damRamiNote_' + suf)}`)}</div>`);
        }
      }
      const _ihT = p.ihram ? computeIhramTotals() : { fullN: 0, minorMudds: 0, minorOther: 0 };
      if (p.ihram) {
        if (_ihT.fullN === 0 && _ihT.minorMudds === 0 && _ihT.minorOther === 0) {
          lines.push(`<div class="zk-res-row"><span>${_itT('damIhramNoneTick')}</span></div>`);
        } else {
          if (_ihT.minorMudds > 0) {
            const _mKg = `${_fmtNum(_ihT.minorMudds * 0.675, 3)}–${_fmtNum(_ihT.minorMudds * 0.75, 2)}`;
            lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damIhramMinorLine', { c: _ihT.minorMudds })}</strong><span>${_itT('fgIhramMuddSpec', { m: _ihT.minorMudds, kg: _mKg, l: _fmtNum(_ihT.minorMudds * 0.8, 1) })}</span>${_inSumDetHtml('tDamDetailsBtn', _itT('damHairNatural'))}</div>`);
          }
          if (_ihT.minorOther > 0) {
            lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damIhramMinorLine', { c: _ihT.minorOther })}</strong><span>${mId === 'hanafi' ? _itT('fgIhramMinorHa', { c: _ihT.minorOther, kg: _fmtNum(_ihT.minorOther * 1.75, 2) }) : _itT('fgIhramMinorOther', { c: _ihT.minorOther })}</span>${_inSumDetHtml('tDamDetailsBtn', _itT('damHairNatural'))}</div>`);
          }
          if (_ihT.fullN > 0) {
            const n = _ihT.fullN;
            lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damIhramFullLine', { n })}</strong><span>${_itT('damR_ihram', { n, f: 3 * n, p: 6 * n, s: 3 * n, spec: _dmSpec })}</span>${_inSumDetHtml('tDamDetailsBtn', `${_itT('damIhramCountRule_' + suf)}\n\n${_itT('dmWho_ihram', { spec: _dmSpec })}\n\n${_itT('damHairNatural')}`)}</div>`);
          }
        }
      }
      if (p.hunt) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_hunt')}</strong><span>${_itT('damR_hunt')}</span>${_inSumDetHtml('tDamDetailsBtn', _itT('damHuntExempt'))}</div>`);
      if (p.block) { const n = _nonNegInt(st.nBlock, 50); if (n > 0) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_block')}</strong><span>${_itT(mId === 'hanafi' ? 'damR_block_ha' : 'damR_block', { n, spec: _dmSpec })}</span>${_inSumDetHtml('tDamDetailsBtn', _itT(mId === 'hanafi' ? 'dmWho_block_ha' : 'dmWho_block'))}</div>`); }
      if (p.inter) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;color:#fecdd3;"><strong>${_itT('damC_inter')}</strong><span>${_itT('damR_inter_' + suf)}</span>${_inSumDetHtml('tDamDetailsBtn', _itT(mId === 'hanafi' ? 'dmWho_inter_ha' : 'dmWho_inter'))}</div>`);
      if (p.after1) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_after1')}</strong><span>${_itT('damR_after1_' + suf, { spec: _dmSpec })}</span></div>`);
      if (p.umrahInt) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;color:#fecdd3;"><strong>${_itT('damC_umrahInt')}</strong><span>${_itT('damR_umrahInt_' + suf, { spec: _dmSpec })}</span></div>`);
      if (p.fawat) lines.push(`<div class="zk-res-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><strong>${_itT('damC_fawat')}</strong><span>${_itT('damR_fawat', { spec: _dmSpec })}</span></div>`);
      const dmGive = [];
      if (p.tam && _nonNegInt(st.nTam, 50) > 0) {
        const n = _nonNegInt(st.nTam, 50);
        dmGive.push({
          title: _itT('damC_tam'),
          mode: 'or',
          options: [
            { tag: _itT('fgOptionFmt', { n: 1 }), text: `${n} × ${_dmSpec}` },
            { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT('fgShare7Fmt', { n }) },
            { tag: _itT('fgIfUnableFmt', { n: 3 }), text: _itT('fgFast10', { f: 10 * n, t3: 3 * n, t7: 7 * n }), fallback: true }
          ]
        });
      }
      if (p.wajib) {
        const _rm = String(st.ramiCnt || '0');
        if ((_rm === '1' || _rm === '2') && mId === 'shafii') {
          const _rmKg = _rm === '1' ? '0.675–0.75' : '1.35–1.5';
          dmGive.push({ title: `${_itT('damC_wajib')} (${_itT('damRami' + _rm)})`, mode: 'single', value: _itT('fgIhramMuddSpec', { m: _rm, kg: _rmKg, l: _fmtNum(Number(_rm) * 0.8, 1) }) });
        } else if ((_rm === '1' || _rm === '2') && mId !== 'shafii') {
          dmGive.push({ title: `${_itT('damC_wajib')} (${_itT('damRami' + _rm)})`, mode: 'single', value: mId === 'hanafi' ? _itT('fgIhramMinorHa', { c: _rm, kg: _fmtNum(Number(_rm) * 1.75, 2) }) : _itT('fgIhramMinorOther', { c: _rm }) });
        } else if (_nonNegInt(st.nWajib, 50) > 0) {
          const n = _nonNegInt(st.nWajib, 50); dmGive.push({ title: _itT('damC_wajib'), mode: 'single', value: `${n} × ${_dmSpec}` });
        }
      }
      if (p.ihram) {
        if (_ihT.minorMudds > 0) {
          const _mKg = `${_fmtNum(_ihT.minorMudds * 0.675, 3)}–${_fmtNum(_ihT.minorMudds * 0.75, 2)}`;
          dmGive.push({ title: _itT('damIhramMinorLine', { c: _ihT.minorMudds }), mode: 'single', value: _itT('fgIhramMuddSpec', { m: _ihT.minorMudds, kg: _mKg, l: _fmtNum(_ihT.minorMudds * 0.8, 1) }) });
        }
        if (_ihT.minorOther > 0) {
          dmGive.push({ title: _itT('damIhramMinorLine', { c: _ihT.minorOther }), mode: 'single', value: mId === 'hanafi' ? _itT('fgIhramMinorHa', { c: _ihT.minorOther, kg: _fmtNum(_ihT.minorOther * 1.75, 2) }) : _itT('fgIhramMinorOther', { c: _ihT.minorOther }) });
        }
        if (_ihT.fullN > 0) {
          const n = _ihT.fullN;
          dmGive.push({
            title: _itT('damIhramFullLine', { n }),
            mode: 'or',
            options: [
              { tag: _itT('fgOptionFmt', { n: 1 }), text: _itT('fgIhramFullSheep', { n, spec: _dmSpec }) },
              { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT(mId === 'hanafi' ? 'fgIhramFullFeed_ha' : 'fgIhramFullFeed', { n, kg: mId === 'hanafi' ? _fmtNum(6 * n * 1.75, 2) : `${_fmtNum(6 * n * 1.35, 1)}–${_fmtNum(6 * n * 1.5, 1)}` }) },
              { tag: _itT('fgOptionFmt', { n: 3 }), text: _itT('fgIhramFullFast', { n }) }
            ]
          });
        }
      }
      if (p.block && _nonNegInt(st.nBlock, 50) > 0) { const n = _nonNegInt(st.nBlock, 50); dmGive.push({ title: _itT('damC_block'), mode: 'single', value: `${n} × ${_dmSpec}`, notes: mId === 'hanafi' ? [{ text: _itT('dmBlockHaHaramNote'), warn: true }] : [] }); }
      if (p.inter) dmGive.push({ title: _itT('damC_inter'), mode: 'single', badge: (mId === 'shafii' || mId === 'hanbali') ? 'order' : undefined, value: _itT('fgInterSac_' + suf) });
      if (p.after1) {
        if (mId === 'hanafi') {
          dmGive.push({ title: _itT('damC_after1'), mode: 'single', value: `1 × ${_dmSpec}`, notes: [{ text: _itT('damAfter1HaNoTakhyir'), warn: true }] });
        } else if (mId === 'maliki') {
          dmGive.push({ title: _itT('damC_after1'), mode: 'single', value: _itT('fgBadanahSpec'), notes: [{ text: _itT('damAfter1MaNote'), warn: true }] });
        } else if (mId === 'hanbali') {
          dmGive.push({
            title: _itT('damC_after1'),
            mode: 'or',
            options: [
              { tag: _itT('fgOptionFmt', { n: 1 }), text: `1 × ${_dmSpec}` },
              { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT('fgIhramFullFeed', { n: 1, kg: '8.1–9' }) },
              { tag: _itT('fgOptionFmt', { n: 3 }), text: _itT('fgIhramFullFast', { n: 1 }) }
            ],
            notes: [{ text: _itT('damAfter1HbNote'), warn: true }]
          });
        } else {
          dmGive.push({
            title: _itT('damC_after1'),
            mode: 'or',
            options: [
              { tag: _itT('fgOptionFmt', { n: 1 }), text: `1 × ${_dmSpec}` },
              { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT('fgIhramFullFeed', { n: 1, kg: '8.1–9' }) },
              { tag: _itT('fgOptionFmt', { n: 3 }), text: _itT('fgIhramFullFast', { n: 1 }) }
            ]
          });
        }
      }
      if (p.umrahInt) {
        if (mId === 'shafii' || mId === 'maliki') {
          dmGive.push({ title: _itT('damC_umrahInt'), mode: 'single', badge: mId === 'shafii' ? 'order' : undefined, value: _itT('fgUmrahIntBadanah_' + suf) });
        } else if (mId === 'hanbali') {
          dmGive.push({
            title: _itT('damC_umrahInt'),
            mode: 'or',
            options: [
              { tag: _itT('fgOptionFmt', { n: 1 }), text: `1 × ${_dmSpec}` },
              { tag: _itT('fgOptionFmt', { n: 2 }), text: _itT('fgIhramFullFeed', { n: 1, kg: '8.1–9' }) },
              { tag: _itT('fgOptionFmt', { n: 3 }), text: _itT('fgIhramFullFast', { n: 1 }) }
            ]
          });
        } else {
          dmGive.push({ title: _itT('damC_umrahInt'), mode: 'single', value: `1 × ${_dmSpec}`, notes: [{ text: _itT('damUmrahIntHaNote'), warn: true }] });
        }
      }
      if (p.fawat) dmGive.push({ title: _itT('damC_fawat'), mode: 'single', value: `1 × ${_dmSpec}` });
      if (lines.length === 1) lines.push(`<div class="zk-res-row"><span>${_itT('kaffZeroMsg')}</span></div>`);
      box.innerHTML = lines.join('<div class="zk-summary-divider"></div>') + (dmGive.length ? _finalGiveHtml(dmGive) : '');
    };
    const fields = [];
    if (p.ihram) {
      const catRows = IHRAM_CATS.map(c => {
        const on = !!st.ihramCats[c];
        const qtySeg = (c === 'hair' || c === 'nails') && on ? `<div class="zk-seg-sm" style="margin-top:6px;">${[['1', 'damIhram1'], ['2', 'damIhram2'], ['3', 'damIhram3p']].map(([v, lk]) => `<button type="button" class="zk-pill ${String(c === 'hair' ? st.hairQty : st.nailQty) === v ? 'active' : ''}" data-ihqty="${c}:${v}">${_itT(lk)}</button>`).join('')}</div>` : '';
        return `<div style="display:flex;flex-direction:column;">${_pickRowHtml(c, on, _itT('damIhramCat_' + c), '', 'data-ihcat')}${qtySeg}</div>`;
      }).join('');
      const _ihForgotHtml = `<label class="zk-check-row" style="margin-top:4px;"><input type="checkbox" id="it-dm-forgot" ${st.ihForgot ? 'checked' : ''}><span>${_itT('damForgotLbl_' + suf)}</span></label>`;
      fields.push(`<div class="zk-field"><label>${_itT('damIhramCatsTitle')}</label><div class="zk-list" style="margin-top:4px;">${catRows}</div>${_ihForgotHtml}</div>`);
      fields.push(`<details class="zk-details"><summary><span>${_itT('damIhramRuleTitle')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT('damIhramCountRule_' + suf)}</div></div></details>`);
    }
    if (p.wajib) {
      const _rmCur = String(st.ramiCnt || '0');
      fields.push(`<div class="zk-field"><label>${_itT('damWajibRamiLbl')}</label><div class="zk-seg-sm" style="display:grid;grid-template-columns:repeat(2,1fr);">${[['0', 'damRami0'], ['1', 'damRami1'], ['2', 'damRami2'], ['3', 'damRami3']].map(([v, lk]) => `<button type="button" class="zk-pill ${_rmCur === v ? 'active' : ''}" data-dmrm="${v}">${_itT(lk)}</button>`).join('')}</div><div class="zk-hint">${_itT('damRamiNote_' + suf)}</div></div>`);
      fields.push(`<details class="zk-details"><summary><span>${_itT('damWajibExtraBtn')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT('damWajibMinaWida_' + suf)}</div></div></details>`);
    }
    [['tam', 'nTam'], ['wajib', 'nWajib'], ['block', 'nBlock']].forEach(([k, fk]) => {
      if (p[k] && !(k === 'wajib' && (String(st.ramiCnt || '0') === '1' || String(st.ramiCnt || '0') === '2'))) {
        fields.push(`<div class="zk-field"><label>${_itT('damC_' + k)} (${_itT('damCountLbl')})</label><input type="number" min="0" max="50" class="zk-input" data-dmi="${fk}" value="${st[fk]}"></div>`);
      }
    });
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button></div>
      ${fields.length ? `<div class="zk-group">${fields.join('')}</div>` : ''}
      <div class="zk-summary" id="it-dm-res"></div>
      ${_termsBoxHtml('dam')}`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    scrEl.querySelectorAll('[data-dmrm]').forEach(b => {
      b.onclick = () => {
        st.ramiCnt = b.dataset.dmrm;
        _setJson('dheen_dam_v2', st);
        window._renderDamFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl);
      };
    });
    scrEl.querySelectorAll('[data-ihcat]').forEach(row => {
      row.onclick = () => {
        const c = row.getAttribute('data-ihcat');
        if (st.ihramCats[c]) delete st.ihramCats[c]; else st.ihramCats[c] = true;
        _setJson('dheen_dam_v2', st);
        window._renderDamFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl);
      };
    });
    scrEl.querySelectorAll('[data-ihqty]').forEach(b => {
      b.onclick = () => {
        const [c, v] = b.dataset.ihqty.split(':');
        if (c === 'hair') { st.hairQty = v; st.hairCnt = v; } else st.nailQty = v;
        _setJson('dheen_dam_v2', st);
        window._renderDamFlow(scrEl, ftrEl, 'calc', onBackMenu, onSetStep, doneLbl);
      };
    });
    const fgCb = scrEl.querySelector('#it-dm-forgot');
    if (fgCb) fgCb.onchange = () => { st.ihForgot = !!fgCb.checked; _setJson('dheen_dam_v2', st); drawRes(); };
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
        ${_introDetHtml('hawlIntroT', _itT('hawlIntroB'))}
        ${_termsBoxHtml('hawl')}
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
      <details class="zk-details"><summary><span>${_itT('tHawlCheckBtn')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT('hwDayChecklist')}\n\n${_itT('fgHawlSpec')}</div></div></details>
      <details class="zk-details"><summary><span>${_itT('tHawlDipBtn')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT('hwDipNote_' + (_madhab() === 'hanafi' ? 'ha' : _madhab() === 'maliki' ? 'ma' : _madhab() === 'hanbali' ? 'hb' : 'sh'))}\n\n${_itT('calcExtraEdgeHawl')}</div></div></details>
      ${_termsBoxHtml('hawl')}
      <div class="zk-note">${_itT('hawlSetOk')}</div>
      <button type="button" class="zk-primary-btn" id="it-hw-zk">${_itT('cmOptAnnualT')}</button>`;
    ftrEl.innerHTML = '';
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

  // === 7. LIVE DAILY EXCHANGE RATE ENGINE — ALL 166 WORLD CURRENCIES (NO "Other currency") ===
  const _FX_ALL_CODES = [
    'AED','AFN','ALL','AMD','ANG','AOA','ARS','AUD','AWG','AZN','BAM','BBD','BDT','BGN','BHD','BIF','BMD','BND','BOB','BRL','BSD','BTN','BWP','BYN','BZD',
    'CAD','CDF','CHF','CLF','CLP','CNH','CNY','COP','CRC','CUP','CVE','CZK','DJF','DKK','DOP','DZD','EGP','ERN','ETB','EUR','FJD','FKP','FOK','GBP','GEL',
    'GGP','GHS','GIP','GMD','GNF','GTQ','GYD','HKD','HNL','HRK','HTG','HUF','IDR','ILS','IMP','INR','IQD','IRR','ISK','JEP','JMD','JOD','JPY','KES','KGS',
    'KHR','KID','KMF','KRW','KWD','KYD','KZT','LAK','LBP','LKR','LRD','LSL','LYD','MAD','MDL','MGA','MKD','MMK','MNT','MOP','MRU','MUR','MVR','MWK','MXN',
    'MYR','MZN','NAD','NGN','NIO','NOK','NPR','NZD','OMR','PAB','PEN','PGK','PHP','PKR','PLN','PYG','QAR','RON','RSD','RUB','RWF','SAR','SBD','SCR','SDG',
    'SEK','SGD','SHP','SLE','SLL','SOS','SRD','SSP','STN','SYP','SZL','THB','TJS','TMT','TND','TOP','TRY','TTD','TVD','TWD','TZS','UAH','UGX','USD','UYU',
    'UZS','VES','VND','VUV','WST','XAF','XCD','XCG','XDR','XOF','XPF','YER','ZAR','ZMW','ZWG','ZWL'
  ];
  const _FX_QUICK_CODES = ['AED', 'SAR', 'QAR', 'KWD', 'OMR', 'BHD', 'USD', 'EUR', 'GBP', 'INR', 'MYR', 'SGD', 'IDR', 'PKR', 'BDT', 'TRY'];
  const _FX_FALLBACK_NAMES = {
    CLF: 'Chilean Unit of Account', CNH: 'Chinese Yuan (Offshore)', FOK: 'Faroese Krona', GGP: 'Guernsey Pound',
    IMP: 'Manx Pound', JEP: 'Jersey Pound', KID: 'Kiribati Dollar', TVD: 'Tuvaluan Dollar', XCG: 'Caribbean Guilder',
    XDR: 'IMF Special Drawing Rights', ZWG: 'Zimbabwe Gold'
  };
  let _fxDispLang = '', _fxDispObj = null;
  function _fxCurName(code) {
    const c = String(code || '').toUpperCase();
    try {
      const lang = (typeof state !== 'undefined' && state && state.lang && state.lang !== 'la') ? state.lang : 'en';
      if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
        if (_fxDispLang !== lang) {
          _fxDispLang = lang;
          try { _fxDispObj = new Intl.DisplayNames([lang, 'en'], { type: 'currency' }); }
          catch (e) { _fxDispObj = new Intl.DisplayNames(['en'], { type: 'currency' }); }
        }
        const n = _fxDispObj.of(c);
        if (n && n.toUpperCase() !== c) return n;
      }
    } catch (e) {}
    return _FX_FALLBACK_NAMES[c] || c;
  }
  function _fxAllCodesFromCache(cache) {
    const set = new Set(_FX_ALL_CODES);
    if (cache && cache.usdRates) {
      Object.keys(cache.usdRates).forEach(k => { if (/^[A-Z]{3}$/.test(k)) set.add(k); });
    }
    return Array.from(set).sort();
  }
  const _FX_CACHE_KEY = 'dheen_fx_rates_cache_v1';
  const _FX_TTL_MS = 6 * 3600 * 1000;

  function _defaultFxBase() {
    try {
      const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (['ml', 'hi', 'ta', 'kn'].includes(lang) || tz.includes('kolkata') || tz.includes('calcutta')) return 'INR';
      if (lang === 'id' || tz.includes('jakarta')) return 'IDR';
      if (lang === 'ms' || tz.includes('kuala_lumpur')) return 'MYR';
      if (lang === 'bn' || tz.includes('dhaka')) return 'BDT';
      if (lang === 'tr' || tz.includes('istanbul')) return 'TRY';
      if (tz.includes('dubai')) return 'AED';
      if (tz.includes('riyadh') || lang === 'ar') return 'SAR';
      if (tz.includes('qatar')) return 'QAR';
      if (tz.includes('kuwait')) return 'KWD';
      if (tz.includes('muscat')) return 'OMR';
      if (tz.includes('bahrain')) return 'BHD';
      if (tz.includes('karachi')) return 'PKR';
    } catch (e) {}
    return 'USD';
  }
  function _fxFmtRate(r) {
    const v = Number(r);
    if (!isFinite(v) || v <= 0) return '';
    const d = v >= 100 ? 2 : (v >= 1 ? 4 : 5);
    return String(Number(v.toFixed(d)));
  }
  function _fxFmtDate(iso) {
    if (!iso) return '';
    try {
      const dt = new Date(iso.length === 10 ? iso + 'T00:00:00Z' : iso);
      if (!isNaN(dt.getTime())) {
        return dt.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
      }
    } catch (e) {}
    return String(iso).slice(0, 10);
  }
  function _fetchJsonWithTimeout(url, ms) {
    const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), ms || 8000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal, cache: 'no-store' } : { cache: 'no-store' })
      .then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .finally(() => { if (tmr) clearTimeout(tmr); });
  }
  let _fxInflight = null;
  window._fxRateEngine = {
    getAllCodes: () => _fxAllCodesFromCache(window._fxRateEngine.getCache()),
    getCurrencyName: _fxCurName,
    getCache: () => {
      const c = _getJson(_FX_CACHE_KEY, null);
      return (c && c.usdRates && typeof c.usdRates === 'object') ? c : null;
    },
    getCrossRate: (fromCode, toCode, cacheObj) => {
      const f = String(fromCode || '').trim().toUpperCase();
      const t = String(toCode || '').trim().toUpperCase();
      if (!f || !t) return 0;
      if (f === t) return 1;
      const c = cacheObj || window._fxRateEngine.getCache();
      if (!c || !c.usdRates) return 0;
      const rf = f === 'USD' ? 1 : Number(c.usdRates[f]);
      const rt = t === 'USD' ? 1 : Number(c.usdRates[t]);
      if (!isFinite(rf) || rf <= 0 || !isFinite(rt) || rt <= 0) return 0;
      return rt / rf;
    },
    isFresh: (c) => {
      if (!c || !c.fetchedAt) return false;
      const age = Date.now() - Number(c.fetchedAt);
      const sameDay = new Date(c.fetchedAt).toDateString() === new Date().toDateString();
      return sameDay && age >= 0 && age < _FX_TTL_MS;
    },
    fetchLive: (force) => {
      const cached = window._fxRateEngine.getCache();
      if (!force && window._fxRateEngine.isFresh(cached)) {
        return Promise.resolve({ cache: cached, status: 'live' });
      }
      if (_fxInflight) return _fxInflight;
      _fxInflight = _fetchJsonWithTimeout('https://open.er-api.com/v6/latest/USD', 8000)
        .then(j => {
          if (!j || j.result !== 'success' || !j.rates || !j.rates.INR) throw new Error('bad er-api');
          const usdRates = { USD: 1 };
          Object.keys(j.rates).forEach(k => { const v = Number(j.rates[k]); if (isFinite(v) && v > 0) usdRates[k.toUpperCase()] = v; });
          const dtIso = j.time_last_update_utc ? new Date(j.time_last_update_utc).toISOString().slice(0, 10) : _todayYmd();
          const obj = { usdRates, dateStr: dtIso, fetchedAt: Date.now(), source: 'open.er-api.com' };
          _setJson(_FX_CACHE_KEY, obj);
          return { cache: obj, status: 'live' };
        })
        .catch(() => _fetchJsonWithTimeout('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', 8000)
          .then(j => {
            if (!j || !j.usd || !j.usd.inr) throw new Error('bad jsdelivr');
            const usdRates = { USD: 1 };
            Object.keys(j.usd).forEach(k => { const v = Number(j.usd[k]); if (isFinite(v) && v > 0) usdRates[k.toUpperCase()] = v; });
            const obj = { usdRates, dateStr: String(j.date || _todayYmd()).slice(0, 10), fetchedAt: Date.now(), source: 'currency-api' };
            _setJson(_FX_CACHE_KEY, obj);
            return { cache: obj, status: 'live' };
          })
        )
        .catch(() => {
          const old = window._fxRateEngine.getCache();
          return { cache: old, status: old ? 'offline-saved' : 'offline-none' };
        })
        .finally(() => { _fxInflight = null; });
      return _fxInflight;
    }
  };

  function _getFxState() {
    const raw = _getJson('dheen_fx_v2', null) || {};
    const validSet = new Set(_FX_ALL_CODES);
    let base = (raw.base && typeof raw.base === 'string') ? raw.base.toUpperCase() : _defaultFxBase();
    if (!validSet.has(base)) base = _defaultFxBase();
    const picks = {};
    const srcPicks = (raw.picks && typeof raw.picks === 'object') ? raw.picks : { AED: true, SAR: true, USD: true };
    Object.keys(srcPicks).forEach(k => {
      const up = k.toUpperCase();
      if (srcPicks[k] && up !== 'OTHER' && up !== base && validSet.has(up)) picks[up] = true;
    });
    if (!Object.keys(picks).length && !raw.picks) {
      picks[base === 'AED' ? 'INR' : 'AED'] = true;
      picks[base === 'USD' ? 'EUR' : 'USD'] = true;
    }
    const rows = (raw.rows && typeof raw.rows === 'object') ? { ...raw.rows } : {};
    delete rows.OTHER;
    return { base, picks, rows, inlineOpen: !!raw.inlineOpen };
  }
  function _syncFxAutoRates(fx, cache, allCodes) {
    if (!cache) return false;
    let changed = false;
    (allCodes || _FX_ALL_CODES).forEach(c => {
      if (!fx.picks[c]) return;
      const r = fx.rows[c] || { amt: '', rate: '', manual: false };
      if (r.manual) { fx.rows[c] = r; return; }
      const cr = window._fxRateEngine.getCrossRate(c, fx.base, cache);
      if (cr > 0) {
        const nextR = _fxFmtRate(cr);
        if (r.rate !== nextR) { r.rate = nextR; changed = true; }
      }
      fx.rows[c] = r;
    });
    return changed;
  }
  function _calcFxTotal(fx, allCodes) {
    return (allCodes || _FX_ALL_CODES).reduce((s, c) => {
      if (!fx.picks[c] || c === fx.base) return s;
      const r = fx.rows[c] || {};
      return s + Math.max(0, parseFloat(r.amt) || 0) * Math.max(0, parseFloat(r.rate) || 0);
    }, 0);
  }
  function _fxStatusText(status, cache) {
    if (status === 'fetching') return _itT('fxFetching');
    if (status === 'live' && cache) return _itT('fxLiveFmt', { d: _fxFmtDate(cache.dateStr) });
    if (cache) return _itT('fxOfflineSavedFmt', { d: _fxFmtDate(cache.dateStr) });
    return _itT('fxOfflineManual');
  }

  window._getFxLiveInfo = function () {
    const fx = _getFxState();
    const cache = window._fxRateEngine.getCache();
    const allCodes = _fxAllCodesFromCache(cache);
    _syncFxAutoRates(fx, cache, allCodes);
    const activeCodes = allCodes.filter(c => !!fx.picks[c] && c !== fx.base && Math.max(0, parseFloat((fx.rows[c] || {}).amt) || 0) > 0);
    const total = Math.round(_calcFxTotal(fx, allCodes) * 100) / 100;
    return { total, base: fx.base, codes: activeCodes };
  };

  window._mountFxWidget = function (host, opts) {
    if (!host) return;
    const o = opts || {};
    const fx = _getFxState();
    let curCache = window._fxRateEngine.getCache();
    let allCodes = _fxAllCodesFromCache(curCache);
    let curStatus = curCache ? (window._fxRateEngine.isFresh(curCache) ? 'live' : 'offline-saved') : 'fetching';
    let searchQuery = '';
    let showAllList = false;
    _syncFxAutoRates(fx, curCache, allCodes);
    _setJson('dheen_fx_v2', fx);

    const renderListOptions = (container) => {
      const q = searchQuery.trim().toLowerCase();
      const filtered = allCodes.filter(c => {
        if (c === fx.base) return false;
        if (!q) return true;
        return c.toLowerCase().includes(q) || _fxCurName(c).toLowerCase().includes(q);
      });
      if (!filtered.length) {
        container.innerHTML = `<div style="padding:10px;text-align:center;font-size:0.8em;color:var(--zk-muted);">${_itT('fxNoMatch')}</div>`;
        return;
      }
      container.innerHTML = filtered.map(c => {
        const on = !!fx.picks[c];
        return `<button type="button" class="zk-fx-opt ${on ? 'active' : ''}" data-fxopt="${c}">
          <span style="font-weight:800;min-width:38px;">${c}</span>
          <span class="zk-fx-opt-name">${_esc(_fxCurName(c))}</span>
          <span aria-hidden="true">${on ? '✓' : '+'}</span>
        </button>`;
      }).join('');
      container.querySelectorAll('[data-fxopt]').forEach(btn => {
        btn.onclick = () => {
          const c = btn.dataset.fxopt;
          if (fx.picks[c]) delete fx.picks[c]; else fx.picks[c] = true;
          _syncFxAutoRates(fx, curCache, allCodes);
          _setJson('dheen_fx_v2', fx);
          draw();
        };
      });
    };

    const draw = () => {
      if (!host.isConnected) return;
      allCodes = _fxAllCodesFromCache(curCache);
      const chosen = allCodes.filter(c => !!fx.picks[c] && c !== fx.base);
      const baseOpts = allCodes.map(b => `<option value="${b}" ${fx.base === b ? 'selected' : ''}>${b} — ${_esc(_fxCurName(b))}</option>`).join('');
      const tot = _calcFxTotal(fx, allCodes);
      const isOk = curStatus === 'live' && !!curCache;
      const quickSet = _FX_QUICK_CODES.filter(c => c !== fx.base);
      const listVisible = showAllList || searchQuery.trim().length > 0;
      const notifyLive = () => {
        if (typeof o.onLiveChange === 'function') {
          const tVal = Math.round(_calcFxTotal(fx, allCodes) * 100) / 100;
          const act = allCodes.filter(c => !!fx.picks[c] && c !== fx.base && Math.max(0, parseFloat((fx.rows[c] || {}).amt) || 0) > 0);
          o.onLiveChange(tVal, fx.base, act);
        }
      };

      host.innerHTML = `
        <div class="zk-fx-body">
          <div class="zk-note">${_itT('fxAutoNote')}</div>
          <div class="zk-field">
            <label>${_itT('fxBaseLbl')}</label>
            <select class="zk-input" data-fxbase="1">${baseOpts}</select>
          </div>
          <div class="zk-fx-status ${isOk ? 'is-live' : (curStatus === 'fetching' ? 'is-load' : 'is-off')}">
            <span class="zk-fx-status-txt">${_fxStatusText(curStatus, curCache)}</span>
            <button type="button" class="zk-fx-refresh" data-fxref="1">↻ ${_itT('fxRefresh')}</button>
          </div>
          <div class="zk-field">
            <label>${_itT('fxPickMoneyLbl')}</label>
            <div class="zk-fx-chips">
              ${quickSet.map(c => `<button type="button" class="zk-fx-chip ${fx.picks[c] ? 'active' : ''}" data-fxchip="${c}">${c}</button>`).join('')}
            </div>
            <div class="zk-fx-search-row" style="margin-top:6px;">
              <input type="search" class="zk-input zk-fx-search" data-fxsearch="1" value="${_esc(searchQuery)}" placeholder="${_esc(_itT('fxSearchPh'))}">
              <button type="button" class="zk-fx-browse-btn" data-fxall="1">${listVisible && !searchQuery.trim() ? _itT('fxHideAll') : _itT('fxAllBtn', { n: allCodes.length - 1 })}</button>
            </div>
            <div class="zk-fx-all-list" data-fxlist="1" style="margin-top:5px;display:${listVisible ? 'flex' : 'none'};"></div>
          </div>
          ${chosen.map(c => {
            const r = fx.rows[c] || { amt: '', rate: '', manual: false };
            const sub = Math.max(0, parseFloat(r.amt) || 0) * Math.max(0, parseFloat(r.rate) || 0);
            return `<div class="zk-fx-row" data-fxrow="${c}">
              <div class="zk-fx-row-top">
                <span class="zk-fx-code">${c} <span style="font-weight:500;font-size:0.8em;color:var(--zk-muted);">— ${_esc(_fxCurName(c))}</span></span>
                <span style="display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
                  <span class="zk-fx-sub" data-fxsub="${c}">= ${_fmtNum(sub)} ${fx.base}</span>
                  <button type="button" class="zk-fx-rm" data-fxrm="${c}" aria-label="Remove ${c}">×</button>
                </span>
              </div>
              <div class="zk-grid-2">
                <div class="zk-field"><label>${_itT('fxAmt')} (${c})</label><input type="number" step="any" min="0" class="zk-input" data-fxc="${c}" data-fxf="amt" value="${_esc(r.amt || '')}" placeholder="0"></div>
                <div class="zk-field">
                  <label style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                    <span>1 ${c} → ${fx.base}</span>
                    ${r.manual ? `<button type="button" class="zk-fx-auto-btn" data-fxauto="${c}">${_itT('fxUseAuto')}</button>` : ''}
                  </label>
                  <input type="number" step="any" min="0" class="zk-input" data-fxc="${c}" data-fxf="rate" value="${_esc(r.rate || '')}" placeholder="0">
                </div>
              </div>
            </div>`;
          }).join('')}
          <div class="zk-summary" style="padding:10px 12px;">
            <div class="zk-res-row"><span>${_itT('fxTotal')} (${fx.base})</span><span class="zk-res-big" data-fxtot="1">${_fmtNum(tot)} ${fx.base}</span></div>
          </div>
        </div>`;

      const listEl = host.querySelector('[data-fxlist]');
      if (listEl && listVisible) renderListOptions(listEl);

      const baseSel = host.querySelector('[data-fxbase]');
      if (baseSel) baseSel.onchange = () => {
        fx.base = baseSel.value;
        delete fx.picks[fx.base];
        allCodes.forEach(c => { if (fx.rows[c]) fx.rows[c].manual = false; });
        _syncFxAutoRates(fx, curCache, allCodes);
        _setJson('dheen_fx_v2', fx);
        draw();
      };
      const refBtn = host.querySelector('[data-fxref]');
      if (refBtn) refBtn.onclick = () => triggerFetch(true);
      host.querySelectorAll('[data-fxchip]').forEach(ch => {
        ch.onclick = () => {
          const c = ch.dataset.fxchip;
          if (fx.picks[c]) delete fx.picks[c]; else fx.picks[c] = true;
          _syncFxAutoRates(fx, curCache, allCodes);
          _setJson('dheen_fx_v2', fx);
          draw();
        };
      });
      host.querySelectorAll('[data-fxrm]').forEach(rb => {
        rb.onclick = () => {
          delete fx.picks[rb.dataset.fxrm];
          _setJson('dheen_fx_v2', fx);
          draw();
        };
      });
      const allBtn = host.querySelector('[data-fxall]');
      if (allBtn) allBtn.onclick = () => {
        showAllList = !showAllList;
        if (!showAllList) searchQuery = '';
        draw();
      };
      const sInp = host.querySelector('[data-fxsearch]');
      if (sInp) sInp.oninput = () => {
        searchQuery = sInp.value;
        const lv = showAllList || searchQuery.trim().length > 0;
        if (listEl) {
          listEl.style.display = lv ? 'flex' : 'none';
          if (lv) renderListOptions(listEl);
        }
      };
      host.querySelectorAll('[data-fxauto]').forEach(ab => {
        ab.onclick = () => {
          const c = ab.dataset.fxauto;
          fx.rows[c] = fx.rows[c] || { amt: '', rate: '', manual: false };
          fx.rows[c].manual = false;
          _syncFxAutoRates(fx, curCache, allCodes);
          _setJson('dheen_fx_v2', fx);
          draw();
        };
      });
      const updateTotalsOnly = () => {
        const totEl = host.querySelector('[data-fxtot]');
        if (totEl) totEl.textContent = `${_fmtNum(_calcFxTotal(fx, allCodes))} ${fx.base}`;
        chosen.forEach(c => {
          const r = fx.rows[c] || {};
          const subEl = host.querySelector(`[data-fxsub="${c}"]`);
          if (subEl) subEl.textContent = `= ${_fmtNum(Math.max(0, parseFloat(r.amt) || 0) * Math.max(0, parseFloat(r.rate) || 0))} ${fx.base}`;
        });
      };
      host.querySelectorAll('[data-fxc]').forEach(el => {
        el.oninput = () => {
          const c = el.dataset.fxc, f = el.dataset.fxf;
          fx.rows[c] = fx.rows[c] || { amt: '', rate: '', manual: false };
          if (f === 'rate') {
            fx.rows[c].rate = el.value;
            fx.rows[c].manual = el.value.trim() !== '';
          } else {
            fx.rows[c].amt = el.value;
          }
          _setJson('dheen_fx_v2', fx);
          updateTotalsOnly();
          notifyLive();
        };
      });
      notifyLive();
    };

    const triggerFetch = (force) => {
      curStatus = 'fetching';
      const stEl = host.querySelector('.zk-fx-status');
      const stTxt = host.querySelector('.zk-fx-status-txt');
      if (stEl) { stEl.classList.remove('is-live', 'is-off'); stEl.classList.add('is-load'); }
      if (stTxt) stTxt.textContent = _itT('fxFetching');
      window._fxRateEngine.fetchLive(force).then(res => {
        if (!host.isConnected) return;
        curCache = res.cache;
        curStatus = res.status;
        if (curCache) {
          allCodes = _fxAllCodesFromCache(curCache);
          _syncFxAutoRates(fx, curCache, allCodes);
          _setJson('dheen_fx_v2', fx);
          const active = document.activeElement;
          if (active && host.contains(active) && active.tagName === 'INPUT') {
            allCodes.forEach(c => {
              if (!fx.picks[c]) return;
              const r = fx.rows[c] || {};
              if (r.manual) return;
              const rInp = host.querySelector(`[data-fxc="${c}"][data-fxf="rate"]`);
              if (rInp && rInp !== active) rInp.value = r.rate || '';
            });
            const stEl2 = host.querySelector('.zk-fx-status');
            const stTxt2 = host.querySelector('.zk-fx-status-txt');
            if (stEl2) { stEl2.classList.remove('is-load', 'is-off', 'is-live'); stEl2.classList.add(curStatus === 'live' ? 'is-live' : 'is-off'); }
            if (stTxt2) stTxt2.textContent = _fxStatusText(curStatus, curCache);
            const totEl = host.querySelector('[data-fxtot]');
            if (totEl) totEl.textContent = `${_fmtNum(_calcFxTotal(fx, allCodes))} ${fx.base}`;
            allCodes.forEach(c => {
              if (!fx.picks[c]) return;
              const r = fx.rows[c] || {};
              const subEl = host.querySelector(`[data-fxsub="${c}"]`);
              if (subEl) subEl.textContent = `= ${_fmtNum(Math.max(0, parseFloat(r.amt) || 0) * Math.max(0, parseFloat(r.rate) || 0))} ${fx.base}`;
            });
            if (typeof o.onLiveChange === 'function') {
              const tVal = Math.round(_calcFxTotal(fx, allCodes) * 100) / 100;
              const act = allCodes.filter(c => !!fx.picks[c] && c !== fx.base && Math.max(0, parseFloat((fx.rows[c] || {}).amt) || 0) > 0);
              o.onLiveChange(tVal, fx.base, act);
            }
            return;
          }
          draw();
        } else {
          const stEl2 = host.querySelector('.zk-fx-status');
          const stTxt2 = host.querySelector('.zk-fx-status-txt');
          if (stEl2) { stEl2.classList.remove('is-load', 'is-live'); stEl2.classList.add('is-off'); }
          if (stTxt2) stTxt2.textContent = _fxStatusText(curStatus, curCache);
        }
      });
    };

    draw();
    if (!curCache || !window._fxRateEngine.isFresh(curCache)) triggerFetch(false);
  };

  window._renderAnnualInlineFxHtml = function () {
    const fx = _getFxState();
    const live = window._getFxLiveInfo();
    const open = !!(fx.inlineOpen || live.total > 0);
    const badgeHtml = live.total > 0
      ? `<span class="zk-badge is-cash" data-fxsum-badge="1" style="margin-left:4px;">+${_fmtNum(live.total)} ${_esc(live.base)}</span>`
      : `<span data-fxsum-badge="1" style="display:none;"></span>`;
    return `
      <details class="zk-details zk-fx-card" id="zk-annual-fx-details" ${open ? 'open' : ''}>
        <summary>
          <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
            <span style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;">
              <i data-lucide="arrow-left-right" style="width:14px;height:14px;flex-shrink:0;"></i>
              <span>${_itT('zkFxBtn')}</span>${badgeHtml}
            </span>
            <span style="font-size:0.76em;font-weight:500;opacity:0.78;">${_itT('fxToggleHint')}</span>
          </span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div class="zk-details-body" id="zk-annual-fx-host"></div>
      </details>`;
  };
  window._bindAnnualInlineFx = function (scrEl, onLiveChange) {
    const det = scrEl.querySelector('#zk-annual-fx-details');
    const host = scrEl.querySelector('#zk-annual-fx-host');
    if (!det || !host) return;
    const syncSumBadge = (tot, baseCur) => {
      const b = det.querySelector('[data-fxsum-badge]');
      if (!b) return;
      if (tot > 0) {
        b.className = 'zk-badge is-cash'; b.style.display = ''; b.style.marginLeft = '4px'; b.textContent = `+${_fmtNum(tot)} ${baseCur || ''}`;
      } else {
        b.style.display = 'none'; b.textContent = '';
      }
    };
    let mounted = false;
    const mountNow = () => {
      if (mounted) return;
      mounted = true;
      window._mountFxWidget(host, {
        inline: true,
        onLiveChange: (tot, baseCur, codes) => {
          syncSumBadge(tot, baseCur);
          if (typeof onLiveChange === 'function') onLiveChange(tot, baseCur, codes);
        }
      });
    };
    if (det.open) mountNow();
    det.ontoggle = () => {
      const fx = _getFxState();
      fx.inlineOpen = !!det.open;
      _setJson('dheen_fx_v2', fx);
      if (det.open) mountNow();
    };
  };

  window._renderFxFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, onJumpAnnual) {
    const fx = _getFxState(); fx.inlineOpen = true; _setJson('dheen_fx_v2', fx);
    onJumpAnnual(false, 0);
  };

  // === 8. STANDALONE FARA'ID FLOW (pick -> calc, 15 Classical Heirs + Akdariyyah/Musharrakah/Muqasamah/Mu'addah/Asl!) ===
  window._renderFaraidFlow = function (scrEl, ftrEl, step, onBackMenu, onSetStep, doneLbl) {
    const mId = _madhab();
    const suf = mId === 'hanafi' ? 'ha' : (mId === 'maliki' ? 'ma' : (mId === 'hanbali' ? 'hb' : 'sh'));
    const def = {
      picks: { spouse: true, father: true, mother: true, sons: true, daughters: true },
      estate: '', deceased: 'male', wives: 1, husband: 1,
      sons: 1, daughters: 1, sonSons: 1, sonDaughters: 1,
      brothers: 1, sisters: 1, patBrothers: 1, patSisters: 1, utSibs: 1, paternalUncle: 1,
      shafiiRadd: true,
      dedHaram: '', dedColl: '', dedFun: '', dedHuman: '', dedAllah: '', dedAllahWilled: false, dedWill: '', dedWillToHeir: false,
      disq: {}, disqReason: 'killInt', disqSpouse: 'none',
      flagFetus: false, flagMissing: false, flagSimul: false
    };
    const st = { ...def, ...(_getJson('dheen_faraid_v2', def) || {}) };
    st.picks = st.picks || {};
    st.disq = (st.disq && typeof st.disq === 'object') ? st.disq : {};
    const _computeEstateDeductions = (gross, d, m) => {
      const G = Math.max(0, Number(gross) || 0);
      const haram = Math.max(0, Number(d.haram) || 0);
      const coll = Math.max(0, Number(d.coll) || 0);
      const fun = (d.husbandPaysBurial && (m === 'shafii' || m === 'hanafi')) ? 0 : Math.max(0, Number(d.fun) || 0);
      const human = Math.max(0, Number(d.human) || 0);
      const allah = Math.max(0, Number(d.allah) || 0);
      const will = Math.max(0, Number(d.will) || 0);
      const allahWilled = !!d.allahWilled;
      const willToHeir = !!d.willToHeir;
      const haramPaid = Math.min(G, haram);
      let rem = Math.max(0, G - haramPaid);
      const collPaid = Math.min(rem, coll); rem -= collPaid;
      const funPaid = Math.min(rem, fun); rem -= funPaid;
      let humanPaid = 0, allahPaid = 0, allahFromWill = 0, proRata = false, allahDropped = false;
      if (m === 'shafii') {
        allahPaid = Math.min(rem, allah); rem -= allahPaid;
        humanPaid = Math.min(rem, human); rem -= humanPaid;
      } else if (m === 'hanafi' || m === 'maliki') {
        humanPaid = Math.min(rem, human); rem -= humanPaid;
        if (!allahWilled && allah > 0) allahDropped = true;
      } else {
        // Hanbali: asset-linked first, then human & Allah debts share pro-rata!
        const totD = human + allah;
        if (totD > 0) {
          if (totD <= rem) { humanPaid = human; allahPaid = allah; rem -= totD; }
          else { proRata = true; humanPaid = rem * (human / totD); allahPaid = rem * (allah / totD); rem = 0; }
        }
      }
      const willCap = rem / 3;
      const willedAllahNeed = ((m === 'hanafi' || m === 'maliki') && allahWilled) ? allah : 0;
      const validNonHeirWill = willToHeir ? 0 : will;
      const totThirdReq = validNonHeirWill + willedAllahNeed;
      let willPaid = 0, willExcess = willToHeir ? will : 0;
      if (totThirdReq > 0 && rem > 0) {
        if (totThirdReq <= willCap) {
          willPaid = validNonHeirWill;
          allahFromWill = willedAllahNeed;
        } else {
          const sc = willCap / totThirdReq;
          willPaid = validNonHeirWill * sc;
          allahFromWill = willedAllahNeed * sc;
          willExcess += Math.max(0, validNonHeirWill - willPaid);
        }
      } else if (!willToHeir && will > willCap) {
        willExcess = will - willCap;
      }
      const net = Math.max(0, rem - willPaid - allahFromWill);
      const anyDed = (haram > 0 || coll > 0 || fun > 0 || human > 0 || allah > 0 || will > 0);
      return { G, haramPaid, haram, collPaid, funPaid, humanPaid, allahPaid, allahFromWill, allahDropped, proRata, willPaid, willCap, willExcess, willToHeir, net, anyDed, insolvent: anyDed && net <= 1e-6 && G > 0 };
    };
    window._computeEstateDeductions = _computeEstateDeductions;
    const items = ['spouse', 'father', 'mother', 'grandFather', 'matGm', 'patGm', 'sons', 'daughters', 'sonSons', 'sonDaughters', 'brothers', 'sisters', 'patBrothers', 'patSisters', 'utSibs', 'paternalUncle'];
    if (step === 'pick') {
      const cnt = () => items.filter(k => !!st.picks[k]).length;
      const isMale = st.deceased !== 'female';
      const spouseTitle = _itT(isMale ? 'frLivingWife' : 'frLivingHusband');
      const spouseDesc = _itT(isMale ? 'frSpouseMaleDesc' : 'frSpouseFemaleDesc');
      scrEl.innerHTML = `
        <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-menu">← ${_itT('cmBackMenu')}</button></div>
        ${_introDetHtml('frIntroT', _itT('frIntroB'))}
        ${_termsBoxHtml('faraid')}
        <div class="zk-group" style="padding:10px 11px;">
          <div class="zk-field">
            <label>${_itT('frWhoDied')}</label>
            <div class="zk-seg-sm">
              <button type="button" class="zk-pill ${isMale ? 'active' : ''}" data-frpdec="male">${_itT('frMale')}</button>
              <button type="button" class="zk-pill ${!isMale ? 'active' : ''}" data-frpdec="female">${_itT('frFemale')}</button>
            </div>
            <div class="zk-hint">${_itT('frOrNote')}</div>
          </div>
        </div>
        <div class="zk-step-head"><h4 class="zk-step-title" style="font-size:0.95em;">${_itT('frPickT')}</h4></div>
        <div class="zk-list">${items.map(k => _pickRowHtml(k, !!st.picks[k], k === 'spouse' ? spouseTitle : _itT('frP_' + k), k === 'spouse' ? spouseDesc : '', 'data-frpk')).join('')}</div>
        <details class="zk-details"><summary><span>${_itT('frEdgesTitle')}</span><span aria-hidden="true">▾</span></summary><div class="zk-details-body"><div class="zk-who-body">${_itT('frEdgesBody_' + suf)}</div></div></details>
        <div class="zk-note">${_itT('frNoteNext')}</div>
        <div class="zk-pick-err" id="cm-err" style="display:${cnt() === 0 ? 'block' : 'none'};">${_itT('cmPickAtLeastOne')}</div>`;
      ftrEl.innerHTML = `<button type="button" class="zk-primary-btn" id="cm-cont" ${cnt() === 0 ? 'disabled' : ''}><span>${_itT('cmContinue')} (${cnt()})</span><span aria-hidden="true">→</span></button>`;
      scrEl.querySelector('#cm-bk-menu').onclick = onBackMenu;
      scrEl.querySelectorAll('[data-frpdec]').forEach(b => {
        b.onclick = () => {
          st.deceased = b.dataset.frpdec;
          _setJson('dheen_faraid_v2', st);
          window._renderFaraidFlow(scrEl, ftrEl, 'pick', onBackMenu, onSetStep, doneLbl);
        };
      });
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
    if (Number(st.fxInEstate) > 0) {
      st.estate = String(Math.max(0, Math.round(((parseFloat(st.estate) || 0) - Number(st.fxInEstate)) * 100) / 100));
      st.fxInEstate = 0;
      _setJson('dheen_faraid_v2', st);
    }
    const cntFields = [
      ['spouse', '#it-fr-wv', 'wives', 4, 'frSpouseM', true],
      ['sons', '#it-fr-so', 'sons', 20, 'frSons', false],
      ['daughters', '#it-fr-da', 'daughters', 20, 'frDaughters', false],
      ['sonSons', '#it-fr-ss', 'sonSons', 20, 'frSonSons', false],
      ['sonDaughters', '#it-fr-sd', 'sonDaughters', 20, 'frSonDaughters', false],
      ['brothers', '#it-fr-br', 'brothers', 20, 'frBrothers', false],
      ['sisters', '#it-fr-si', 'sisters', 20, 'frSisters', false],
      ['patBrothers', '#it-fr-pb', 'patBrothers', 20, 'frPatBrothers', false],
      ['patSisters', '#it-fr-ps', 'patSisters', 20, 'frPatSisters', false],
      ['utSibs', '#it-fr-ut', 'utSibs', 20, 'frUtSibs', false],
      ['paternalUncle', '#it-fr-un', 'paternalUncle', 10, 'frPaternalUncle', false]
    ];
    const drawFr = () => {
      const fxLive = window._getFxLiveInfo();
      const homeEst = Math.max(0, parseFloat(st.estate) || 0);
      const totalGross = Math.round((homeEst + fxLive.total) * 100) / 100;
      const _fCur = fxLive.total > 0 && fxLive.base ? fxLive.base : _itT('fgLocalCur');
      const ded = _computeEstateDeductions(totalGross, {
        haram: st.dedHaram, coll: st.dedColl, fun: st.dedFun, husbandPaysBurial: (st.deceased === 'female' && st.husbandPaysBurial !== false),
        human: st.dedHuman, allah: st.dedAllah, allahWilled: !!st.dedAllahWilled,
        will: st.dedWill, willToHeir: !!st.dedWillToHeir
      }, mId);
      const totalEst = ded.net;

      // Apply individual heir disqualifications (mahrum does NOT block other heirs!)
      const disqRows = [];
      const _dReason = st.disqReason || 'killInt';
      const _reasonBlocksNow = (k) => {
        if (_dReason === 'killInt' || _dReason === 'relig') return true;
        if (_dReason === 'killAcc') return (mId === 'shafii' || mId === 'hanbali');
        if (_dReason === 'zina') return (st.deceased !== 'female' && (k === 'sons' || k === 'daughters'));
        return false;
      };
      const _effCnt = (k, rawVal) => {
        const raw = Math.max(0, rawVal);
        const dq = Math.min(raw, _nonNegInt(st.disq[k], raw));
        if (dq > 0 && _reasonBlocksNow(k)) {
          disqRows.push(`${_itT('frP_' + k)} (${dq})`);
          return raw - dq;
        }
        return raw;
      };
      // Spouse status handling (Talaq al-Farar, Raj'i, No Nikah, Killing, Religion)
      let spBarred = false, spNoteKey = '';
      const spSt = st.disqSpouse || 'none';
      if (p.spouse) {
        if (spSt === 'killInt' || spSt === 'relig' || spSt === 'noNikah') spBarred = true;
        else if (spSt === 'killAcc') {
          if (mId === 'shafii' || mId === 'hanbali') spBarred = true;
          else spNoteKey = mId === 'hanafi' ? 'frDisqKillAccNote_ha' : 'frDisqKillAccNote_ma';
        } else if (spSt === 'divRaj') spNoteKey = 'frDisqDivInheritNote';
        else if (spSt === 'divFarIn' && st.deceased !== 'female') {
          if (mId === 'shafii') spBarred = true;
          else spNoteKey = 'frDisqDivInheritNote';
        } else if (spSt === 'divFarOut' && st.deceased !== 'female') {
          if (mId === 'maliki') spNoteKey = 'frDisqDivInheritNote';
          else spBarred = true;
        }
        if (spBarred) disqRows.push(_itT(st.deceased === 'female' ? 'frLivingHusband' : 'frLivingWife'));
      }
      const inp = {
        estate: totalEst, deceased: st.deceased,
        husband: (p.spouse && st.deceased === 'female' && !spBarred) ? 1 : 0,
        wives: (p.spouse && st.deceased !== 'female' && !spBarred) ? st.wives : 0,
        father: p.father ? _effCnt('father', 1) : 0, mother: p.mother ? _effCnt('mother', 1) : 0,
        grandFather: p.grandFather ? _effCnt('grandFather', 1) : 0, matGm: p.matGm ? _effCnt('matGm', 1) : 0, patGm: p.patGm ? _effCnt('patGm', 1) : 0,
        sons: p.sons ? _effCnt('sons', st.sons) : 0, daughters: p.daughters ? _effCnt('daughters', st.daughters) : 0,
        sonSons: p.sonSons ? _effCnt('sonSons', st.sonSons) : 0, sonDaughters: p.sonDaughters ? _effCnt('sonDaughters', st.sonDaughters) : 0,
        brothers: p.brothers ? _effCnt('brothers', st.brothers) : 0, sisters: p.sisters ? _effCnt('sisters', st.sisters) : 0,
        patBrothers: p.patBrothers ? _effCnt('patBrothers', st.patBrothers) : 0, patSisters: p.patSisters ? _effCnt('patSisters', st.patSisters) : 0,
        utSibs: p.utSibs ? _effCnt('utSibs', st.utSibs) : 0, paternalUncle: p.paternalUncle ? _effCnt('paternalUncle', st.paternalUncle) : 0,
        shafiiRadd: st.shafiiRadd !== false
      };
      const res = _computeFaraid(inp, mId);
      // === UNBORN FETUS (HAML) REAL ESCROW RESERVE MATH ===
      let fetusEscrow = null;
      if (st.flagFetus && !ded.insolvent && res.rows.length > 0 && totalEst > 0) {
        if (mId === 'maliki') {
          fetusEscrow = { mode: 'freeze', pct: 100, amt: totalEst, distRows: [] };
        } else {
          let scenarios = [];
          if (mId === 'hanafi') {
            scenarios = [
              _computeFaraid({ ...inp, sons: inp.sons + 1 }, mId),
              _computeFaraid({ ...inp, daughters: inp.daughters + 1 }, mId)
            ];
          } else if (mId === 'hanbali') {
            scenarios = [
              _computeFaraid({ ...inp, sons: inp.sons + 2 }, mId),
              _computeFaraid({ ...inp, daughters: inp.daughters + 2 }, mId)
            ];
          } else {
            const minRows = [];
            if (inp.husband) minRows.push({ key: 'husband', label: _itT('frSpouseF').replace(/\s*\(.*?\)/, ''), share: 1 / 4 });
            if (inp.wives > 0) minRows.push({ key: 'wives', label: `${_itT('frSpouseM').replace(/\s*\(.*?\)/, '')} (${inp.wives})`, share: 1 / 8 });
            if (inp.father) minRows.push({ key: 'father', label: _itT('frFather'), share: 1 / 6 });
            if (inp.mother) minRows.push({ key: 'mother', label: _itT('frMother'), share: 1 / 6 });
            if (!inp.mother && (inp.matGm || (inp.patGm && !inp.father))) minRows.push({ key: 'gm', label: _itT('frMatGm'), share: 1 / 6 });
            if (!inp.father && inp.grandFather) minRows.push({ key: 'grandFather', label: _itT('frGrandFather'), share: 1 / 6 });
            const usedFrac = minRows.reduce((s, x) => s + x.share, 0);
            const escFrac = Math.max(0, 1 - usedFrac);
            fetusEscrow = {
              mode: 'escrow',
              pct: escFrac * 100,
              amt: totalEst * escFrac,
              distRows: minRows.map(x => ({ ...x, pct: x.share * 100, amount: totalEst * x.share }))
            };
          }
          if (scenarios.length === 2) {
            const distRows = [];
            let sumShare = 0;
            res.rows.forEach(r => {
              const r1 = scenarios[0].rows.find(x => x.key === r.key);
              const r2 = scenarios[1].rows.find(x => x.key === r.key);
              const minSh = Math.min(r1 ? r1.share : 0, r2 ? r2.share : 0);
              if (minSh > 1e-6) {
                distRows.push({ key: r.key, label: r.label, share: minSh, pct: minSh * 100, amount: totalEst * minSh });
                sumShare += minSh;
              }
            });
            const escFrac = Math.max(0, 1 - sumShare);
            fetusEscrow = { mode: 'escrow', pct: escFrac * 100, amt: totalEst * escFrac, distRows };
          }
        }
      }
      const box = scrEl.querySelector('#it-fr-res'); if (!box) return;
      const zeroHintEl = scrEl.querySelector('#it-fr-zero-note');
      if (zeroHintEl) {
        const hasZero = cntFields.some(([pk, , k, mx, , onlyMale]) => p[pk] && (!onlyMale || st.deceased !== 'female') && _nonNegInt(st[k], mx) === 0);
        zeroHintEl.style.display = hasZero ? 'block' : 'none';
      }
      const raddWrap = scrEl.querySelector('#it-fr-radd-wrap');
      if (raddWrap) raddWrap.style.display = (mId === 'shafii' && res.hasBloodRemainder) ? 'flex' : 'none';
      const dedSummaryLines = [];
      const frPreGive = [];
      if (ded.anyDed) {
        if (ded.haramPaid > 0) { dedSummaryLines.push(`<div class="zk-res-row" style="color:#fecdd3;"><span>− ${_itT('frGiveHaram')}</span><span>${_fmtNum(ded.haramPaid)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveHaram'), mode: 'single', value: `${_fmtNum(ded.haramPaid)} ${_fCur}` }); }
        if (ded.collPaid > 0) { dedSummaryLines.push(`<div class="zk-res-row"><span>− ${_itT('frGiveColl')}</span><span>${_fmtNum(ded.collPaid)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveColl'), mode: 'single', value: `${_fmtNum(ded.collPaid)} ${_fCur}` }); }
        if (ded.funPaid > 0) { dedSummaryLines.push(`<div class="zk-res-row"><span>− ${_itT('frGiveFun')}</span><span>${_fmtNum(ded.funPaid)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveFun'), mode: 'single', value: `${_fmtNum(ded.funPaid)} ${_fCur}` }); }
        if (ded.humanPaid > 0) { dedSummaryLines.push(`<div class="zk-res-row"><span>− ${_itT('frGiveHuman')}</span><span>${_fmtNum(ded.humanPaid)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveHuman'), mode: 'single', value: `${_fmtNum(ded.humanPaid)} ${_fCur}` }); }
        const totAllahOut = ded.allahPaid + ded.allahFromWill;
        if (totAllahOut > 0) { dedSummaryLines.push(`<div class="zk-res-row"><span>− ${_itT('frGiveAllah')}</span><span>${_fmtNum(totAllahOut)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveAllah'), mode: 'single', value: `${_fmtNum(totAllahOut)} ${_fCur}` }); }
        if (ded.allahDropped) dedSummaryLines.push(`<div class="zk-hint" style="color:#fde047;">${_itT('frAllahVolLine')} — ${_itT(mId === 'hanafi' ? 'frAllahDroppedNote_ha' : 'frAllahAfterNote_ma')}</div>`);
        if (ded.proRata) dedSummaryLines.push(`<div class="zk-hint" style="color:#fde047;">${_itT('frAllahProRataFmt', { h: _fmtNum(ded.humanPaid), a: _fmtNum(ded.allahPaid) })}</div>`);
        if (ded.willPaid > 0) { dedSummaryLines.push(`<div class="zk-res-row"><span>− ${_itT('frGiveWill')}</span><span>${_fmtNum(ded.willPaid)} ${_fCur}</span></div>`); frPreGive.push({ title: _itT('frGiveWill'), mode: 'single', value: `${_fmtNum(ded.willPaid)} ${_fCur}` }); }
        if (ded.willToHeir && Number(st.dedWill) > 0) dedSummaryLines.push(`<div class="zk-hint" style="color:#fecdd3;">⚠ ${_itT('frWillHeirNote')}</div>`);
        else if (ded.willExcess > 0.01) dedSummaryLines.push(`<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frWillCapNote', { cap: _fmtNum(ded.willCap), ex: _fmtNum(ded.willExcess) })}</div>`);
        dedSummaryLines.push(`<div class="zk-res-row" style="font-weight:800;border-top:1px solid rgba(255,255,255,0.18);padding-top:4px;"><span>${_itT('frNetEstateLbl')}</span><span>${_fmtNum(ded.net)} ${_fCur}</span></div>`);
      }
      const extraAlerts = [];
      if (ded.insolvent) extraAlerts.push(`<div class="zk-hint" style="color:#fecdd3;font-weight:800;">⚠ ${_itT('frInsolventMsg')}<br>${_itT('frInsolventRule_' + suf)}</div>`);
      if (spNoteKey) extraAlerts.push(`<div class="zk-hint" style="color:#fde047;">${_itT(spNoteKey)}</div>`);
      if (_dReason === 'killAcc' && (mId === 'hanafi' || mId === 'maliki') && Object.values(st.disq).some(v => Number(v) > 0)) extraAlerts.push(`<div class="zk-hint" style="color:#fde047;">${_itT('frDisqKillAccNote_' + suf)}</div>`);
      if (_dReason === 'zina' && st.deceased === 'female' && ((st.disq.sons || 0) > 0 || (st.disq.daughters || 0) > 0)) extraAlerts.push(`<div class="zk-hint" style="color:#fde047;">${_itT('frDisqZinaFemNote')}</div>`);
      if (st.flagMissing) extraAlerts.push(`<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frFlagMissing')}</div>`);
      if (st.flagSimul) extraAlerts.push(`<div class="zk-hint" style="color:#fde047;">⚠ ${_itT(mId === 'hanbali' ? 'frFlagSimul_hb' : 'frFlagSimul')}</div>`);
      const heirFinalItems = ded.insolvent ? [] : (fetusEscrow ? [
        ...fetusEscrow.distRows.map(r => ({ title: r.label, mode: 'single', value: `${_fmtNum(r.pct, 2)}% • ${_fmtNum(r.amount)} ${_fCur}` })),
        { title: _itT('frEscrowFetusLbl'), mode: 'single', value: `${_fmtNum(fetusEscrow.pct, 2)}% • ${_fmtNum(fetusEscrow.amt)} ${_fCur}` }
      ] : res.rows.map(r => {
        const amtTxt = r.amount > 0 ? `${_fmtNum(r.pct, 2)}% • ${_fmtNum(r.amount)} ${_fCur}` : `${_fmtNum(r.pct, 2)}% ${_itT('fgEstateShareOnly')}`;
        const notes = (r.count > 1 && r.roleKey)
          ? [_itT('frEachFmt', { role: _itT(r.roleKey), pct: _fmtNum(r.perPersonPct, 2), amt: r.perPersonAmt > 0 ? ` • ${_fmtNum(r.perPersonAmt)} ${_fCur}` : '' })]
          : [];
        return { title: r.label, mode: 'single', value: amtTxt, notes };
      }));
      const frFinalList = [
        ...(frPreGive.length ? [{ section: _itT('fgPayFirstHd') }, ...frPreGive] : []),
        ...(heirFinalItems.length ? [{ section: _itT('fgThenHeirsHd') }, ...heirFinalItems] : [])
      ];
      box.innerHTML = `
        <div class="zk-summary-head">${_madhabCap(mId)} • ${fetusEscrow ? `${_itT('frEscrowModeHd')} • ` : ''}${_itT('frAslLbl')}: ${res.aslTag || '—'} • ${_itT('frTotalCheck')}: ${fetusEscrow ? _fmtNum(100 - fetusEscrow.pct, 1) + '% + ' + _fmtNum(fetusEscrow.pct, 1) + '% ' + _itT('frEscrowTag') : _fmtNum(res.totalFrac * 100, 1) + '%'}</div>
        ${fxLive.total > 0 ? `<div class="zk-res-row"><span>${_itT('fxRowLabel')} (${fxLive.codes.join(', ')})</span><span>+ ${_fmtNum(fxLive.total)} ${fxLive.base}</span></div>` : ''}
        ${totalGross > 0 && fxLive.total > 0 ? `<div class="zk-res-row" style="font-weight:800;"><span>${_itT('frEstate')}</span><span>${_fmtNum(totalGross)} ${fxLive.base}</span></div>` : ''}
        ${dedSummaryLines.join('')}
        ${ded.insolvent ? '' : (fetusEscrow ? `
          ${fetusEscrow.distRows.map(r => `<div class="zk-fr-row"><div class="zk-fr-top"><span style="font-weight:700;">${r.label} (${_itT('frCertainNow')})</span><span style="font-weight:800;white-space:nowrap;">${_fmtNum(r.pct, 2)}% • ${_fmtNum(r.amount)}</span></div></div>`).join('')}
          <div class="zk-fr-row" style="border-color:#fde047;"><div class="zk-fr-top"><span style="font-weight:800;color:#fde047;">⏳ ${_itT('frEscrowFetusLbl')}</span><span style="font-weight:800;color:#fde047;white-space:nowrap;">${_fmtNum(fetusEscrow.pct, 2)}% • ${_fmtNum(fetusEscrow.amt)}</span></div></div>
        ` : res.rows.map(r => `
          <div class="zk-fr-row">
            <div class="zk-fr-top">
              <span style="font-weight:700;">${r.label}</span>
              <span style="font-weight:800;white-space:nowrap;flex-shrink:0;">${_fmtNum(r.pct, 2)}%${r.amount > 0 ? ` • ${_fmtNum(r.amount)}` : ''}</span>
            </div>
            ${(r.fracStr || r.reasonStr) ? `<div class="zk-fr-meta">${r.fracStr ? `<strong>${r.fracStr}</strong>` : ''}${r.fracStr && r.reasonStr ? ' • ' : ''}${r.reasonStr || ''}</div>` : ''}
            ${r.count > 1 && r.roleKey ? `<div class="zk-fr-each">↳ ${_itT('frEachFmt', { role: _itT(r.roleKey), pct: _fmtNum(r.perPersonPct, 2), amt: r.perPersonAmt > 0 ? ` • ${_fmtNum(r.perPersonAmt)}` : '' })}</div>` : ''}
          </div>`).join(''))}
        ${!ded.insolvent && res.baytAlMal > 1e-6 ? `<div class="zk-res-row"><span>${_itT('frBaytAlMal')}</span><span>${_fmtNum(res.baytAlMal * 100, 2)}%</span></div>` : ''}
        ${disqRows.length ? `<div class="zk-res-row" style="color:#fecdd3;"><span>${_itT('frDisqResTag')}: ${disqRows.join(', ')}</span><span>0%</span></div>` : ''}
        ${res.blocked.length ? `<div class="zk-res-row" style="opacity:0.78;"><span>${_itT('frBlocked')}: ${res.blocked.join(', ')}</span><span>0%</span></div>` : ''}
        ${extraAlerts.join('')}
        ${mId === 'shafii' && st.flagFetus ? `<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frFlagFetus_sh')}</div>` : ''}
        ${mId === 'maliki' && st.flagFetus ? `<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frFlagFetus_ma')}</div>` : ''}
        ${mId === 'hanbali' && st.flagFetus ? `<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frFlagFetus_hb')}</div>` : ''}
        ${mId === 'hanafi' && st.flagFetus ? `<div class="zk-hint" style="color:#fde047;">⚠ ${_itT('frFlagFetus_ha')}</div>` : ''}
        ${res.notes.map(nk => `<div class="zk-hint" style="color:var(--zk-sum-muted);margin-top:4px;">${_itT(nk)}</div>`).join('')}
        ${_finalGiveHtml(frFinalList)}
        <div class="zk-hint" style="color:var(--zk-sum-muted);margin-top:4px;">${_itT('fgEstateUnitNote', { cur: _fCur })}<br>${_itT('fgEstateAssetsNote')}</div>
        ${_inSumDetHtml('tPreDivBtn', _itT('frInsolventRule_' + suf))}`;
    };
    const fields = [];
    cntFields.forEach(([pk, sel, k, mx, lblK, onlyMale]) => {
      if (p[pk] && (!onlyMale || st.deceased !== 'female')) {
        fields.push(`<div class="zk-field"><label>${_itT(lblK)}</label><input type="number" min="0" max="${mx}" id="${sel.slice(1)}" class="zk-input" value="${st[k]}"></div>`);
      }
    });
    const _disqHeirsList = items.filter(k => k !== 'spouse' && !!p[k]);
    const _disqInputsHtml = _disqHeirsList.map(k => `<div class="zk-field"><label>${_itT('frP_' + k)} — ${_itT('frDisqCountLbl')}</label><input type="number" min="0" max="20" class="zk-input" data-frdisq="${k}" value="${_nonNegInt(st.disq[k], 20)}"></div>`).join('');
    const _spouseOpts = st.deceased === 'female'
      ? [['none', 'frDisqNone'], ['killInt', 'frDisqKillInt'], ['killAcc', 'frDisqKillAcc'], ['relig', 'frDisqRelig'], ['noNikah', 'frDisqNoNikah']]
      : [['none', 'frDisqNone'], ['killInt', 'frDisqKillInt'], ['killAcc', 'frDisqKillAcc'], ['relig', 'frDisqRelig'], ['divRaj', 'frDisqDivRaj'], ['divFarIn', 'frDisqDivFarIn'], ['divFarOut', 'frDisqDivFarOut'], ['noNikah', 'frDisqNoNikah']];
    scrEl.innerHTML = `
      <div class="zk-edit-bar"><button type="button" class="zk-link-btn" id="cm-bk-pick">← ${_itT('cmBackPick')}</button><span class="zk-count-pill">${_itT(st.deceased === 'female' ? 'frFemale' : 'frMale')}</span></div>
      <div class="zk-group">
        <div class="zk-field"><label>${_itT('frEstate')}</label><input type="number" step="any" min="0" id="it-fr-est" class="zk-input" value="${_esc(st.estate)}" placeholder="0"><div class="zk-hint" style="font-weight:600;color:var(--zk-emerald-ink);">${_itT('fxHomeHint')}</div></div>
        <details class="zk-details zk-fx-card" id="it-fr-fx-det">
          <summary>
            <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
              <span style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;"><i data-lucide="arrow-left-right" style="width:14px;height:14px;flex-shrink:0;"></i><span>${_itT('zkFxBtn')}</span></span>
              <span style="font-size:0.76em;font-weight:500;opacity:0.78;">${_itT('fxEstateHint')}</span>
            </span>
            <span aria-hidden="true">▾</span>
          </summary>
          <div class="zk-details-body" id="it-fr-fx-host"></div>
        </details>
        ${fields.join('')}
        <div class="zk-hint" id="it-fr-zero-note" style="display:none;">${_itT('frZeroNote')}</div>
        ${mId === 'shafii' ? `<label class="zk-check-row" id="it-fr-radd-wrap" style="display:none;align-items:flex-start;"><input type="checkbox" id="it-fr-sradd" ${st.shafiiRadd !== false ? 'checked' : ''} style="margin-top:2px;"><span><strong>${_itT('frShafiiRadd')}</strong><br><span style="font-size:0.86em;opacity:0.78;">${_itT('frRaddDesc')}</span></span></label>` : ''}
      </div>
      <details class="zk-details">
        <summary><span style="display:flex;flex-direction:column;gap:2px;min-width:0;"><span>${_itT('frDedCardT')}</span><span style="font-size:0.76em;font-weight:500;opacity:0.78;">${_itT('frDedSub')}</span></span><span aria-hidden="true">▾</span></summary>
        <div class="zk-details-body" style="display:flex;flex-direction:column;gap:8px;">
          <div class="zk-field"><label>${_itT('frDedHaram')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedHaram" value="${_esc(st.dedHaram)}" placeholder="0"></div>
          <div class="zk-field"><label>${_itT('frDedColl')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedColl" value="${_esc(st.dedColl)}" placeholder="0"></div>
          <div class="zk-field"><label>${_itT('frDedFun')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedFun" value="${_esc(st.dedFun)}" placeholder="0"></div>
          ${(st.deceased === 'female' && (mId === 'shafii' || mId === 'hanafi')) ? `<label class="zk-check-row"><input type="checkbox" id="it-fr-hbur" ${st.husbandPaysBurial !== false ? 'checked' : ''}><span>${_itT('frHusbandBurial_' + suf)}</span></label>` : ''}
          <div class="zk-field"><label>${_itT('frDedHuman')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedHuman" value="${_esc(st.dedHuman)}" placeholder="0"></div>
          <div class="zk-field"><label>${_itT('frDedAllah')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedAllah" value="${_esc(st.dedAllah)}" placeholder="0"></div>
          ${(mId === 'hanafi' || mId === 'maliki') ? `<label class="zk-check-row"><input type="checkbox" id="it-fr-awilled" ${st.dedAllahWilled ? 'checked' : ''}><span>${_itT('frDedAllahWilled')}</span></label>` : ''}
          <div class="zk-field"><label>${_itT('frDedWill')}</label><input type="number" step="any" min="0" class="zk-input" data-frded="dedWill" value="${_esc(st.dedWill)}" placeholder="0"></div>
          <label class="zk-check-row"><input type="checkbox" id="it-fr-wheir" ${st.dedWillToHeir ? 'checked' : ''}><span>${_itT('frDedWillToHeir')}</span></label>
          <div class="zk-hint">${_itT('frInsolventRule_' + suf)}</div>
          <div class="zk-hint">${_itT('frFlagNomineeNote')}</div>
        </div>
      </details>
      <details class="zk-details">
        <summary><span style="display:flex;flex-direction:column;gap:2px;min-width:0;"><span>${_itT('frDisqCardT')}</span><span style="font-size:0.76em;font-weight:500;opacity:0.78;">${_itT('frDisqSub')}</span></span><span aria-hidden="true">▾</span></summary>
        <div class="zk-details-body" style="display:flex;flex-direction:column;gap:8px;">
          ${p.spouse ? `<div class="zk-field"><label>${_itT('frDisqSpouseStatus')}</label><select id="it-fr-disq-sp" class="zk-input">${_spouseOpts.map(([v, lk]) => `<option value="${v}" ${st.disqSpouse === v ? 'selected' : ''}>${_itT(lk)}</option>`).join('')}</select></div>` : ''}
          ${_disqHeirsList.length ? `<div class="zk-hint" style="margin-bottom:2px;">${_itT('frDisqApplyHint')}</div><div class="zk-field"><label>${_itT('frDisqCountLbl')}</label><select id="it-fr-disq-rsn" class="zk-input">${[['killInt', 'frDisqKillInt'], ['killAcc', 'frDisqKillAcc'], ['relig', 'frDisqRelig'], ['zina', 'frDisqZina']].map(([v, lk]) => `<option value="${v}" ${st.disqReason === v ? 'selected' : ''}>${_itT(lk)}</option>`).join('')}</select></div>${_disqInputsHtml}` : ''}
          <div class="zk-field"><label>${_itT('frDisqSpecialFlags')}</label>
            <label class="zk-check-row"><input type="checkbox" id="it-fr-ffetus" ${st.flagFetus ? 'checked' : ''}><span>${_itT('frFlagFetus_' + suf)}</span></label>
            <label class="zk-check-row"><input type="checkbox" id="it-fr-fmiss" ${st.flagMissing ? 'checked' : ''}><span>${_itT('frFlagMissing')}</span></label>
            <label class="zk-check-row"><input type="checkbox" id="it-fr-fsimul" ${st.flagSimul ? 'checked' : ''}><span>${_itT(mId === 'hanbali' ? 'frFlagSimul_hb' : 'frFlagSimul')}</span></label>
          </div>
        </div>
      </details>
      <div class="zk-summary" id="it-fr-res"></div>`;
    ftrEl.innerHTML = '';
    scrEl.querySelector('#cm-bk-pick').onclick = () => onSetStep('pick');
    const frDet = scrEl.querySelector('#it-fr-fx-det');
    const frHost = scrEl.querySelector('#it-fr-fx-host');
    if (frDet && frHost) {
      let frMounted = false;
      const mountFrFx = () => {
        if (frMounted) return;
        frMounted = true;
        window._mountFxWidget(frHost, { inline: true, onLiveChange: () => { drawFr(); } });
      };
      frDet.ontoggle = () => { if (frDet.open) mountFrFx(); };
    }
    const estEl = scrEl.querySelector('#it-fr-est');
    if (estEl) estEl.oninput = () => { st.estate = estEl.value; _setJson('dheen_faraid_v2', st); drawFr(); };
    cntFields.forEach(([, sel, k, maxV]) => {
      const el = scrEl.querySelector(sel);
      if (el) el.oninput = () => { st[k] = _nonNegInt(el.value, maxV); _setJson('dheen_faraid_v2', st); drawFr(); };
    });
    scrEl.querySelectorAll('[data-frded]').forEach(el => { el.oninput = () => { st[el.dataset.frded] = el.value; _setJson('dheen_faraid_v2', st); drawFr(); }; });
    const hbCb = scrEl.querySelector('#it-fr-hbur'); if (hbCb) hbCb.onchange = () => { st.husbandPaysBurial = !!hbCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const awCb = scrEl.querySelector('#it-fr-awilled'); if (awCb) awCb.onchange = () => { st.dedAllahWilled = !!awCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const whCb = scrEl.querySelector('#it-fr-wheir'); if (whCb) whCb.onchange = () => { st.dedWillToHeir = !!whCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const spSel = scrEl.querySelector('#it-fr-disq-sp'); if (spSel) spSel.onchange = () => { st.disqSpouse = spSel.value; _setJson('dheen_faraid_v2', st); drawFr(); };
    const rsnSel = scrEl.querySelector('#it-fr-disq-rsn'); if (rsnSel) rsnSel.onchange = () => { st.disqReason = rsnSel.value; _setJson('dheen_faraid_v2', st); drawFr(); };
    scrEl.querySelectorAll('[data-frdisq]').forEach(el => { el.oninput = () => { st.disq[el.dataset.frdisq] = _nonNegInt(el.value, 20); _setJson('dheen_faraid_v2', st); drawFr(); }; });
    const ffCb = scrEl.querySelector('#it-fr-ffetus'); if (ffCb) ffCb.onchange = () => { st.flagFetus = !!ffCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const fmCb = scrEl.querySelector('#it-fr-fmiss'); if (fmCb) fmCb.onchange = () => { st.flagMissing = !!fmCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const fsCb = scrEl.querySelector('#it-fr-fsimul'); if (fsCb) fsCb.onchange = () => { st.flagSimul = !!fsCb.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    const cbR = scrEl.querySelector('#it-fr-sradd'); if (cbR) cbR.onchange = () => { st.shafiiRadd = !!cbR.checked; _setJson('dheen_faraid_v2', st); drawFr(); };
    drawFr();
  };

  // === EMBEDDABLE FAMILY KHATAM PANEL (Inside Quran Recitation Alarm — Save & Start + Reset, NO Done button) ===
  window._renderKhatamPanel = function (container, onChange, opts) {
    if (!container) return;
    const o = opts || {};
    if (!window._khatamDraft) window._startKhatamDraft();
    const kh = window._khatamDraft;
    const draw = () => {
      const doneCnt = Array.from({ length: 30 }, (_, i) => !!kh.done[i + 1]).filter(Boolean).length;
      const pct = Math.round((doneCnt / 30) * 100);
      container.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="zk-callout">${_itT('khSaveHint')}</div>
          <div class="zk-field"><label>${_itT('khSession')}</label><input type="text" id="it-kh-lbl" class="zk-input" value="${_esc(kh.label)}" placeholder="Ramadan Family Khatam"></div>
          <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:8px;">
            <button type="button" id="it-kh-save" class="zk-primary-btn" style="min-height:2.65rem;">${_esc(o.saveLabel || 'Save & Start')}</button>
            <button type="button" id="it-kh-reset" style="padding:0 0.75rem;height:2.65rem;border-radius:12px;border:1px solid rgba(220,38,38,0.45);background:rgba(220,38,38,0.1);color:#dc2626;font-weight:800;cursor:pointer;">${_esc(o.resetLabel || _itT('khReset'))}</button>
          </div>
          <div class="zk-summary">
            <div class="zk-res-row"><span>${_itT('khProgress', { done: doneCnt, pct })}</span></div>
            <div class="it-progress-bar" style="margin-top:6px;"><div class="it-progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="it-khatam-grid">
            ${Array.from({ length: 30 }, (_, i) => {
              const j = i + 1, isD = !!kh.done[j];
              return `<div class="it-juz-cell ${isD ? 'is-done' : ''}">
                <div class="it-juz-top">
                  <span>${_itT('khJuzFmt', { j })}</span>
                  ${isD ? `<span class="it-juz-done-pill">✓ ${_itT('khDoneTag')}</span>` : ''}
                </div>
                <input type="text" class="it-juz-name" data-khn="${j}" value="${_esc(kh.names[j] || '')}" placeholder="${_itT('khNamePh')}">
              </div>`;
            }).join('')}
          </div>
        </div>`;
      const lblEl = container.querySelector('#it-kh-lbl');
      if (lblEl) lblEl.oninput = () => { kh.label = lblEl.value; kh._dirty = true; };
      container.querySelectorAll('[data-khn]').forEach(inp => {
        inp.oninput = () => {
          const j = inp.dataset.khn;
          kh.names[j] = inp.value;
          if (!inp.value.trim()) delete kh.done[j];
          kh._dirty = true;
          if (typeof onChange === 'function') onChange();
        };
      });
      const sBtn = container.querySelector('#it-kh-save');
      if (sBtn) sBtn.onclick = () => {
        if (typeof o.onSave === 'function') o.onSave();
      };
      const rBtn = container.querySelector('#it-kh-reset');
      if (rBtn) rBtn.onclick = () => {
        if (typeof o.onReset === 'function') { o.onReset(); return; }
        kh.label = ''; kh.names = {}; kh.done = {}; kh.enabled = false; kh._dirty = true;
        try { localStorage.removeItem('dheen_khatam_v1'); } catch (e) {}
        try { if (typeof updateNotificationBellBadge === 'function') updateNotificationBellBadge(); } catch (e) {}
        if (typeof refreshTrackerViewIfOpen === 'function') refreshTrackerViewIfOpen();
        draw();
        if (typeof onChange === 'function') onChange();
      };
    };
    draw();
  };

  window.openIslamicTool = function (toolId, subTab) {
    if (toolId === 'khatam') { if (typeof openQuranRecitationAlarmModal === 'function') openQuranRecitationAlarmModal('khatam'); return; }
    if (['fitr', 'annual', 'fidyah', 'kaffarah', 'dam', 'hawl', 'fx', 'faraid'].includes(toolId) || (typeof window._isExtCalcSection === 'function' && window._isExtCalcSection(toolId))) {
      if (typeof openZakatCalculatorModal === 'function') openZakatCalculatorModal(toolId, subTab);
    }
  };
})();
