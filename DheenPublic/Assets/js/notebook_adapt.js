(function () {
  function getDeviceDisplayFitScale() {
    var vw = window.innerWidth || document.documentElement.clientWidth || 395;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var aspect = Math.max(vw, vh) / Math.max(1, Math.min(vw, vh));
    var widthFit;
    if (vw < 560) {
      widthFit = Math.min(1.08, vw / 395);
    } else {
      widthFit = Math.min(1.36, 1.04 + (vw - 560) / 1350);
    }
    var ratioFit = (vw < 560) ? (aspect < 1.35 ? 0.84 : (aspect < 1.72 ? 0.94 : 1.0)) : 1.0;
    return widthFit * ratioFit;
  }

  function applyNotebookAdapt() {
    try {
      var uiScale = 1.0;
      try {
        var saved = parseFloat(localStorage.getItem('dheen_ui_scale'));
        if (!isNaN(saved)) {
          if (saved > 10) saved = saved / 100;
          if (saved >= 0.6 && saved <= 1.8) uiScale = saved;
        }
      } catch (e) {}
      if (typeof window.__sunnahUiScale === 'number' && window.__sunnahUiScale >= 0.7) {
        uiScale = window.__sunnahUiScale;
      }
      var vw = window.innerWidth || document.documentElement.clientWidth || 395;
      var effectiveScale = Number((uiScale * getDeviceDisplayFitScale()).toFixed(3));
      var edgeGap = Math.max(6, Math.min(16, Math.round(vw * 0.018)));
      document.documentElement.style.setProperty('--ui-scale', String(effectiveScale));
      document.documentElement.style.setProperty('--screen-edge-gap', edgeGap + 'px');
      document.documentElement.style.fontSize = (16 * effectiveScale).toFixed(2) + 'px';
    } catch (e) {}
  }

  window.applyNotebookAdapt = applyNotebookAdapt;
  applyNotebookAdapt();

  var _timer = null;
  function onResize() {
    clearTimeout(_timer);
    _timer = setTimeout(applyNotebookAdapt, 60);
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
  if (typeof ResizeObserver === 'function' && document.documentElement) {
    try { new ResizeObserver(onResize).observe(document.documentElement); } catch (e) {}
  }
})();
