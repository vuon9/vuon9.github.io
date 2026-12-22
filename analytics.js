// Google Analytics for the home page, kho and Streak City.
// Visitors in Europe are asked first. The answer ("yes" or "no") is saved as "analytics" and covers all three pages.
(() => {
  if (location.hostname !== 'vuon9.github.io') return;
  const id = 'G-FBKTK0ZF1M', key = 'analytics', title = document.currentScript.dataset.title;
  const europe = /^(Europe|Arctic)\/|^Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|^Asia\/(Nicosia|Famagusta)|^Africa\/Ceuta|^America\/(Cayenne|Guadeloupe|Marigot|Martinique)|^Indian\/(Mayotte|Reunion)/
    .test(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const saved = () => { try { return localStorage.getItem(key); } catch {} };
  const save = (answer) => { try { localStorage.setItem(key, answer); } catch {} };

  function start() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    // Addresses go without their query, because Streak City keeps the typed username there.
    gtag('config', id, {
      page_location: location.origin + location.pathname,
      page_title: title || document.title,
      page_referrer: document.referrer.split(/[?#]/)[0],
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    // <button data-track="copy_homebrew"> counts its clicks as an event with that name.
    addEventListener('click', (event) => {
      const name = event.target.closest('[data-track]')?.dataset.track;
      if (name) gtag('event', name);
    });
  }

  function ask() {
    const bar = document.createElement('section');
    bar.setAttribute('aria-label', 'Cookies');
    bar.innerHTML = `<style>
      .ask-analytics{position:fixed;z-index:99;left:16px;right:16px;bottom:16px;max-width:420px;margin:auto;padding:14px 16px;border:1px solid var(--analytics-line,GrayText);border-radius:10px;background:var(--analytics-bg,Canvas);color:var(--analytics-ink,CanvasText);font-size:16px;line-height:1.45}
      .ask-analytics p{margin:0 0 10px;color:inherit}
      .ask-analytics button{min-height:40px;min-width:76px;margin-right:8px;border:1px solid currentColor;border-radius:8px;background:none;color:inherit;font:inherit;cursor:pointer}
    </style><p>May I use Google Analytics cookies to count visits?</p><button type="button">Yes</button><button type="button">No</button>`;
    bar.className = 'ask-analytics';
    const [yes, no] = bar.querySelectorAll('button');
    yes.onclick = () => { save('yes'); bar.remove(); start(); };
    no.onclick = () => { save('no'); bar.remove(); };
    document.body.append(bar);
  }

  // A page can hold <button data-analytics-choice hidden>. It shows in Europe and asks again.
  function offerChange() {
    for (const button of document.querySelectorAll('[data-analytics-choice]')) {
      button.hidden = false;
      button.onclick = () => {
        try { localStorage.removeItem(key); } catch {}
        for (const cookie of ['_ga', '_ga_' + id.slice(2)])
          for (const domain of ['', ';domain=vuon9.github.io']) document.cookie = cookie + '=;path=/;max-age=0' + domain;
        location.reload();
      };
    }
  }

  addEventListener('load', () => {
    if (europe) offerChange();
    if (!europe || saved() === 'yes') start();
    else if (saved() !== 'no') ask();
  });
})();
