(function () {
  var KEY = 'hy_consent_v1';
  function get() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function set(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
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