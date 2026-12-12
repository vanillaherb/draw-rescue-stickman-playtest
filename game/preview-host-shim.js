/* Standalone web-playtest host shim for static HTTPS preview (never included in game builds). */
(function (root) {
  'use strict';
  if (root.tt) return;

  function showPreviewAdModal(onFinish) {
    var existing = document.getElementById('__playtest-ad-overlay');
    if (existing) existing.remove();
    var ov = document.createElement('div');
    ov.id = '__playtest-ad-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(12,18,28,0.82);display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;padding:20px;box-sizing:border-box;';
    ov.innerHTML =
      '<div style="width:100%;max-width:320px;background:#fff8e6;border:3px solid #5a3318;border-radius:20px;padding:22px 18px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,0.45);color:#4a2810;">' +
        '<div style="font-size:18px;font-weight:800;margin-bottom:8px;">Rewarded Ad Preview</div>' +
        '<div style="font-size:13px;line-height:1.45;color:#6e4422;margin-bottom:18px;">Web playtest simulator â€” choose whether to finish watching or cancel the ad.</div>' +
        '<div style="display:flex;gap:10px;justify-content:center;">' +
          '<button id="__pt-ad-cancel" style="flex:1;padding:11px 12px;border-radius:12px;border:2px solid #5a3318;background:#e8dfd0;color:#4a2810;font-weight:700;font-size:14px;cursor:pointer;">Cancel</button>' +
          '<button id="__pt-ad-claim" style="flex:1;padding:11px 12px;border-radius:12px;border:2px solid #5a3318;background:#ffbe2e;color:#4a2810;font-weight:800;font-size:14px;cursor:pointer;">Watch &amp; Claim</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    var done = false;
    function finish(ended) {
      if (done) return;
      done = true;
      ov.remove();
      onFinish(ended);
    }
    ov.querySelector('#__pt-ad-cancel').onclick = function () { finish(false); };
    ov.querySelector('#__pt-ad-claim').onclick = function () { finish(true); };
  }

  root.tt = {
    getSystemInfoSync: function () {
      var w = root.innerWidth || 390;
      var h = root.innerHeight || 844;
      var ua = (navigator && navigator.userAgent) || '';
      var isIOS = /iPhone|iPad|iPod/i.test(ua);
      return {
        platform: isIOS ? 'ios' : 'android',
        system: isIOS ? 'iOS 17.0' : 'Android 14',
        windowWidth: w,
        windowHeight: h,
        screenWidth: w,
        screenHeight: h,
        pixelRatio: root.devicePixelRatio || 2
      };
    },
    getStorageSync: function (k) {
      try {
        var v = root.localStorage.getItem(k);
        return v === null ? '' : v;
      } catch (_) { return ''; }
    },
    setStorageSync: function (k, v) {
      try {
        root.localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
      } catch (_) {}
    },
    removeStorageSync: function (k) {
      try { root.localStorage.removeItem(k); } catch (_) {}
    },
    createRewardedVideoAd: function () {
      var closeCbs = [];
      var errCbs = [];
      var loadCbs = [];
      return {
        load: function () {
          return Promise.resolve().then(function () {
            loadCbs.slice().forEach(function (fn) { try { fn(); } catch (_) {} });
          });
        },
        show: function () {
          return new Promise(function (resolve) {
            resolve();
            setTimeout(function () {
              showPreviewAdModal(function (isEnded) {
                closeCbs.slice().forEach(function (fn) {
                  try { fn({ isEnded: !!isEnded }); } catch (_) {}
                });
              });
            }, 60);
          });
        },
        onClose: function (fn) { if (typeof fn === 'function') closeCbs.push(fn); },
        offClose: function (fn) { closeCbs = closeCbs.filter(function (x) { return x !== fn; }); },
        onError: function (fn) { if (typeof fn === 'function') errCbs.push(fn); },
        offError: function (fn) { errCbs = errCbs.filter(function (x) { return x !== fn; }); },
        onLoad: function (fn) { if (typeof fn === 'function') loadCbs.push(fn); },
        offLoad: function (fn) { loadCbs = loadCbs.filter(function (x) { return x !== fn; }); },
        destroy: function () { closeCbs = []; errCbs = []; loadCbs = []; }
      };
    },
    addShortcut: function (opts) {
      setTimeout(function () {
        if (opts && typeof opts.success === 'function') opts.success({ errMsg: 'addShortcut:ok' });
        if (opts && typeof opts.complete === 'function') opts.complete({ errMsg: 'addShortcut:ok' });
      }, 120);
    },
    checkShortcut: function (opts) {
      if (opts && typeof opts.success === 'function') opts.success({ status: { exist: false, needUpdate: false } });
    },
    startEntranceMission: function (opts) {
      setTimeout(function () {
        if (opts && typeof opts.success === 'function') opts.success({ errMsg: 'startEntranceMission:ok' });
        if (opts && typeof opts.complete === 'function') opts.complete({ errMsg: 'startEntranceMission:ok' });
      }, 120);
    },
    onShow: function () {},
    offShow: function () {},
    onHide: function () {},
    offHide: function () {}
  };
})(window);

