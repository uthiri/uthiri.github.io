// Reading controls: text size, night mode, copy link, share.
(function () {
  var root = document.documentElement;
  var SIZES = ['s', 'm', 'l'];

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function sizeIndex() {
    var i = SIZES.indexOf(root.dataset.size);
    return i < 0 ? 1 : i;
  }
  function setSize(i) {
    i = Math.max(0, Math.min(SIZES.length - 1, i));
    root.dataset.size = SIZES[i];
    store('uthiri-size', SIZES[i]);
    sync();
  }

  function isNight() { return root.dataset.theme === 'night'; }
  function setTheme(theme) {
    root.dataset.theme = theme;
    store('uthiri-theme', theme);
    sync();
  }

  function sync() {
    var i = sizeIndex();
    each('[data-action="smaller"]', function (b) { b.disabled = i === 0; });
    each('[data-action="bigger"]', function (b) { b.disabled = i === SIZES.length - 1; });
    each('[data-action="theme"]', function (b) { b.setAttribute('aria-pressed', String(isNight())); });
  }

  function pageUrl() { return location.href.split('#')[0]; }

  var copyTimer;
  function copyLink(button) {
    var label = button.querySelector('[data-copy-label]');
    if (label && !label.dataset.original) label.dataset.original = label.textContent;
    function done() {
      if (!label) return;
      label.textContent = 'இணைப்பு நகலெடுக்கப்பட்டது';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { label.textContent = label.dataset.original; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pageUrl()).then(done, function () { window.prompt('', pageUrl()); });
    } else {
      window.prompt('', pageUrl());
    }
  }

  function share() {
    navigator.share({ title: document.title, url: pageUrl() }).catch(function () {});
  }

  // Share buttons appear only where the browser can open a share sheet.
  if (navigator.share) each('[data-action="share"]', function (b) { b.hidden = false; });

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-action]');
    if (!button) return;
    switch (button.dataset.action) {
      case 'smaller': setSize(sizeIndex() - 1); break;
      case 'bigger': setSize(sizeIndex() + 1); break;
      case 'theme': setTheme(isNight() ? 'day' : 'night'); break;
      case 'copy': copyLink(button); break;
      case 'share': share(); break;
    }
  });

  sync();
})();
