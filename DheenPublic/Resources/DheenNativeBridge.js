(function () {
  if (window.__dheenIosBridgeInstalled) return;
  window.__dheenIosBridgeInstalled = true;

  window.__dheenIosState = {
    notifPermission: false,
    locationJson: "",
    hasCompass: true,
    heading: 0.0,
    openNotifications: false
  };

  function post(target, method, args) {
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.dheenBridge) {
        window.webkit.messageHandlers.dheenBridge.postMessage({
          target: target,
          method: method,
          args: args || []
        });
      }
    } catch (e) {}
  }

  function postAsync(target, method, args) {
    return new Promise(function (resolve) {
      const cbId = "cb_" + Date.now() + "_" + Math.random().toString(36).slice(2);
      window.__dheenIosCallbacks = window.__dheenIosCallbacks || {};
      window.__dheenIosCallbacks[cbId] = resolve;
      try {
        window.webkit.messageHandlers.dheenBridge.postMessage({
          target: target,
          method: method,
          args: args || [],
          callbackId: cbId
        });
      } catch (e) {
        resolve(null);
      }
    });
  }

  window.__resolveDheenIosCallback = function (cbId, result) {
    if (window.__dheenIosCallbacks && window.__dheenIosCallbacks[cbId]) {
      const fn = window.__dheenIosCallbacks[cbId];
      delete window.__dheenIosCallbacks[cbId];
      try { fn(result); } catch (e) {}
    }
  };

  window.NativeNotif = {
    hasPermission: function () { return !!window.__dheenIosState.notifPermission; },
    requestPermission: function () { post("NativeNotif", "requestPermission", []); },
    requestLocationPermission: function () { post("NativeNotif", "requestLocationPermission", []); },
    getLastKnownLocationJson: function () { return window.__dheenIosState.locationJson || ""; },
    setPrayerSchedule: function (json) { post("NativeNotif", "setPrayerSchedule", [String(json || "")]); },
    setSanctuarySlides: function (json, hijri, adhanLabel, adhanTime) {
      post("NativeNotif", "setSanctuarySlides", [
        String(json || "[]"),
        String(hijri || ""),
        String(adhanLabel || ""),
        String(adhanTime || "")
      ]);
    },
    setSanctuaryTimeline: function (json) {
      post("NativeNotif", "setSanctuaryTimeline", [String(json || "[]")]);
    },
    updateSanctuaryNotification: function (a, b, c, d, e) {
      post("NativeNotif", "updateSanctuaryNotification", [a, b, c, d, e]);
    },
    cancelNotification: function () { post("NativeNotif", "cancelNotification", []); },
    setAzanAlarmConfig: function (json, enabled) {
      post("NativeNotif", "setAzanAlarmConfig", [String(json || "[]"), !!enabled]);
    },
    canDrawOverlays: function () { return true; },
    requestOverlayAccess: function () { return false; },
    consumeOpenNotifications: function () {
      const pending = !!window.__dheenIosState.openNotifications;
      window.__dheenIosState.openNotifications = false;
      if (pending) post("NativeNotif", "clearOpenNotifications", []);
      return pending;
    },
    consumePendingNotifAction: function () { return ""; },
    readAssetText: function (path) {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", String(path || ""), false);
        xhr.send(null);
        return xhr.responseText || "";
      } catch (e) {
        return "";
      }
    },
    canPinWidget: function () { return true; },
    requestPinWidget: function () {
      post("NativeNotif", "requestPinWidget", []);
      return true;
    }
  };

  window.NativeCompass = {
    hasSensor: function () { return !!window.__dheenIosState.hasCompass; },
    start: function () { post("NativeCompass", "start", []); },
    stop: function () { post("NativeCompass", "stop", []); },
    getHeading: function () { return Number(window.__dheenIosState.heading) || 0; }
  };

  window.NativeTasbih = {
    playClick: function () { post("NativeTasbih", "playClick", []); },
    markAudio: function () { post("NativeTasbih", "markAudio", []); },
    vibrate: function (ms) { post("NativeTasbih", "vibrate", [Number(ms) || 25]); },
    vibratePattern: function (arr) { post("NativeTasbih", "vibratePattern", [arr || []]); }
  };

  window.NativeBrowser = {
    prewarm: function (url) { post("NativeBrowser", "prewarm", [String(url || "")]); },
    openInAppBrowser: function (url, theme) { post("NativeBrowser", "openInAppBrowser", [String(url || ""), String(theme || "")]); },
    updateTheme: function (theme) { post("NativeBrowser", "updateTheme", [String(theme || "")]); },
    shareFile: function (path, mime, title) { post("NativeBrowser", "shareFile", [String(path || ""), String(mime || ""), String(title || "")]); },
    shareAssetOrData: function (name, pathOrData, mime, title) {
      post("NativeBrowser", "shareAssetOrData", [String(name || ""), String(pathOrData || ""), String(mime || ""), String(title || "")]);
    },
    shareText: function (text, title) { post("NativeBrowser", "shareText", [String(text || ""), String(title || "")]); },
    deleteFile: function (path) { post("NativeBrowser", "deleteFile", [String(path || "")]); }
  };

  function syncPdfCall(method, url, body) {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open(method, url, false);
      xhr.send(body || null);
      return xhr.responseText || "";
    } catch (e) {
      return "";
    }
  }

  window.AndroidPdf = {
    openPdf: function (pdfUrl) {
      return parseInt(syncPdfCall("POST", "dheenpdf://open", String(pdfUrl || "")), 10) || -1;
    },
    writePdfChunk: function (chunk, isFirst) {
      syncPdfCall("POST", "dheenpdf://chunk?first=" + (isFirst ? "1" : "0"), String(chunk || ""));
      return true;
    },
    finishPdfChunks: function () {
      return parseInt(syncPdfCall("POST", "dheenpdf://finish", ""), 10) || -1;
    },
    renderPageBase64: function (pageNum, reqWidth) {
      return syncPdfCall("GET", "dheenpdf://render?page=" + (Number(pageNum) || 1) + "&width=" + (Number(reqWidth) || 1080), null);
    },
    closePdf: function () {
      syncPdfCall("POST", "dheenpdf://close", "");
    },
    openInAppBrowser: function (url, theme) { post("NativeBrowser", "openInAppBrowser", [String(url || ""), String(theme || "")]); }
  };

  window.AndroidHost = {
    exitApp: function () { /* iOS apps do not programmatically exit */ },
    openExternalUrl: function (url) { post("NativeBrowser", "openExternalUrl", [String(url || "")]); }
  };
})();
