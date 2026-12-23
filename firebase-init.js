(function () {
  const c = window.FIREBASE_CONFIG || {};
  if (!c.apiKey || c.apiKey.indexOf('PASTE_') === 0 || !c.databaseURL || c.databaseURL.indexOf('PASTE_') === 0) {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.insertAdjacentHTML('afterbegin', '<div style="position:fixed;top:0;left:0;right:0;z-index:99999;background:#dc2626;color:#fff;padding:12px;text-align:center;font-weight:700;">Firebase সেটআপ বাকি — firebase-config.js ফাইলে আপনার config বসান।</div>');
    });
  }
  firebase.initializeApp(c);
  window.fbAuth = firebase.auth();
  window.fbDb = firebase.database();
})();
