// Localized 114 Surah names for all 15 languages (Arabic small text for all except Arabic -> English)
(function () {

  window.getSurahTitleByLang = function (s, lang) {
    if (!s) return '';
    const idx = (s.number || 1) - 1;
    if (lang === 'ar' || lang === 'fa') return (s.name_ar || s.name_en);
    if (lang === 'ml') return s.name_ml || s.name_en;
    const _st = window._SURAH_TITLES_I18N && window._SURAH_TITLES_I18N[lang];
    if (_st && _st[idx]) return _st[idx];
    return s.name_en;
  };

  window.getSurahMeaningByLang = function (s, lang) {
    if (!s) return '';
    const idx = (s.number || 1) - 1;
    if (lang === 'en' || lang === 'ar') return s.meaning_en || '';
    const mList = (typeof SURAH_MEANINGS_I18N !== 'undefined' && SURAH_MEANINGS_I18N[lang]) ? SURAH_MEANINGS_I18N[lang] : null;
    return (mList && mList[idx]) ? mList[idx] : (s.meaning_en || '');
  };

  window.getSurahSubByLang = function (s, lang, revType, versesLabel) {
    if (!s) return '';
    const meaning = window.getSurahMeaningByLang(s, lang);
    return `<span style="display:block;">${meaning}</span><span style="display:block;opacity:0.82;font-size:0.92em;margin-top:1px;">${revType} • ${s.totalAyahs} ${versesLabel}</span>`;
  };
})();
