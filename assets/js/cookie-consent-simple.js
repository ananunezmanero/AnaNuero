/* assets/js/cookie-consent-simple.js
   Simple accept / reject non-essential cookies.
   Blocks scripts marked with: <script type="text/plain" data-consent="analytics" data-src="..."></script>
*/
(function(){
  const COOKIE_NAME = 'cookie_consent_v1';
  const COOKIE_DAYS = 365;

  function setCookie(name, value, days){
    const expires = new Date(Date.now() + days*24*60*60*1000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; samesite=Lax`;
  }
  function getCookie(name){
    const m = document.cookie.match('(^|;)\\s*'+name+'\\s*=\\s*([^;]+)');
    return m ? decodeURIComponent(m.pop()) : null;
  }
  function eraseCookie(name){
    document.cookie = `${name}=; Max-Age=0; path=/; samesite=Lax`;
  }

  // show banner if no consent yet
  function showBanner(){
    const b = document.getElementById('cookie-banner-simple');
    if(b) b.classList.add('cc-visible');
  }
  function hideBanner(){ const b = document.getElementById('cookie-banner-simple'); if(b) b.classList.remove('cc-visible'); }

  // inject blocked scripts when consent given
  function activateScripts(){
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(s => {
      if(s.getAttribute('data-activated') === 'true') return;
      const src = s.getAttribute('data-src');
      const inline = s.textContent && s.textContent.trim();
      if(src){
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        document.head.appendChild(script);
      }
      if(inline){
        const script2 = document.createElement('script');
        script2.text = s.textContent;
        document.head.appendChild(script2);
      }
      s.setAttribute('data-activated','true');
    });
  }

  // init: read cookie
  const raw = getCookie(COOKIE_NAME);
  if(raw){
    try{
      const prefs = JSON.parse(raw);
      if(prefs && prefs.analytics === true){
        // if previously accepted, inject scripts
        activateScripts();
      }
      // if previously rejected, do nothing (tracked in cookie)
    }catch(e){ /* ignore */ }
  } else {
    // first visit -> show banner
    document.addEventListener('DOMContentLoaded', showBanner);
  }

  // handlers
  document.addEventListener('click', function(ev){
    const t = ev.target;
    if(!t) return;
    if(t.id === 'cc-accept-all'){
      // Accept all: set analytics:true
      const obj = { analytics:true, createdAt: new Date().toISOString(), version:1 };
      setCookie(COOKIE_NAME, JSON.stringify(obj), COOKIE_DAYS);
      activateScripts();
      hideBanner();
    } else if(t.id === 'cc-reject-all'){
      // Reject non-essential: set analytics:false
      const obj = { analytics:false, createdAt: new Date().toISOString(), version:1 };
      setCookie(COOKIE_NAME, JSON.stringify(obj), COOKIE_DAYS);
      hideBanner();
    }
  });

  // helper to revoke (console)
  window.revokeCookieConsent = function(){ eraseCookie(COOKIE_NAME); window.location.reload(); };
  window.getCookieConsent = function(){ try{ return JSON.parse(getCookie(COOKIE_NAME)); }catch(e){ return null; } };

})();