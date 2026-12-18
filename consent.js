(function () {
  // Gömülü Pixel Yarış kutusunda ikinci bir onay banner'ı gösterilmez;
  // tercih yalnızca ana sitede sorulur.
  if (/[?&]embed=1(?:&|$)/.test(location.search)) return;

  var KEY = 'hy_consent_v1';
  var COOKIE_MAX_AGE = 31536000;

  function getCookie() {
    var parts = document.cookie ? document.cookie.split(';') : [];
    for (var i = 0; i < parts.length; i += 1) {
      var part = parts[i].trim();
      var pos = part.indexOf('=');
      if (pos > -1 && part.slice(0, pos) === KEY) {
        return decodeURIComponent(part.slice(pos + 1));
      }
    }
    return null;
  }

  function setCookie(val) {
    try {
      document.cookie = KEY + '=' + encodeURIComponent(val) + '; max-age=' + COOKIE_MAX_AGE + '; path=/; SameSite=Lax';
    } catch (e) {}
  }

  function get() {
    try {
      var stored = localStorage.getItem(KEY);
      if (stored === 'granted' || stored === 'denied') return stored;
    } catch (e) {}
    return getCookie();
  }

  function set(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
    setCookie(val);
  }
  function apply(val) {
    if (typeof window.gtag !== 'function') return;
    var granted = val === 'granted';
    window.gtag('consent', 'update', {
      'ad_storage': granted ? 'granted' : 'denied',
      'ad_user_data': granted ? 'granted' : 'denied',
      'ad_personalization': granted ? 'granted' : 'denied',
      'analytics_storage': 'denied'
    });
  }
  var existing = get();
  if (existing === 'granted' || existing === 'denied') {
    try {
      if (localStorage.getItem(KEY) !== existing) localStorage.setItem(KEY, existing);
    } catch (e) {}
    apply(existing);
    return;
  }
  var privacyHref = location.pathname.indexOf('/hizliyaz/') === 0 ? 'gizlilik.html' : '/hizliyaz/gizlilik.html';
  var banner = document.createElement('div');
  banner.className = 'consent-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-live', 'polite');
  banner.setAttribute('aria-label', 'Çerez onayı');
  banner.innerHTML = ''
    + '<div class="consent-inner">'
    + '<p><strong>Çerez ve reklam onayı</strong><br>'
    + 'Hızlı Yaz, oyun verilerini tarayıcında saklar. Google AdSense reklamları için çerez kullanılabilir. '
    + 'EEA/UK/CH ziyaretçileri için onay tercihini seçebilirsin. '
    + '<a href="' + privacyHref + '">Gizlilik Politikası</a></p>'
    + '<div class="consent-actions">'
    + '<button type="button" class="btn btn-ghost btn-small" id="consentReject">Reddet</button>'
    + '<button type="button" class="btn btn-primary btn-small" id="consentAccept">Kabul et</button>'
    + '</div></div>';
  document.body.appendChild(banner);
  function close(val) {
    set(val);
    apply(val);
    banner.remove();
  }
  banner.querySelector('#consentAccept').addEventListener('click', function () { close('granted'); });
  banner.querySelector('#consentReject').addEventListener('click', function () { close('denied'); });
})();