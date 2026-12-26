// Only a shortcut is stored here. The private site handles enrollment,
// sync and offline unlock. Pin its origin so the fragment cannot redirect elsewhere.
(() => {
  'use strict';
  const pin = 'cc45391afda95c51354d8c64472141e372625f7c23591b2cb9badc5ea64352bb';
  const key = 'bt-private-host';
  const $ = id => document.getElementById(id);
  function saved(){
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function home(){ location.replace('/'); }
  function forget(){
    try { localStorage.removeItem(key); } catch {}
    home();
  }
  async function start(){
    const hash = location.hash;
    if (hash) history.replaceState(null, '', location.pathname);
    const incoming = hash.match(/^#(connect|save)=([a-z0-9-]+\.[a-z0-9-]+\.ts\.net)$/);
    const host = incoming ? incoming[2] : saved();
    if (!host || (hash && !incoming && !['#remove','#prepare'].includes(hash))) return home();
    if (!/^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net$/.test(host)) return home();
    const origin = 'https://' + host + ':8443';
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(origin));
    const digest = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
    if (digest !== pin) return home();
    $('forget').onclick = forget;
    $('forget').hidden = !saved();
    if (hash === '#remove') {
      $('title').textContent = 'Remove My tools?';
      $('help').textContent = 'This removes the shortcut here. If you saved a private copy for rounds, erase it separately in My tools under Device settings.';
      return;
    }
    if (incoming && incoming[1] === 'connect') {
      $('title').textContent = 'Connect My tools';
      $('help').textContent = 'For setup, turn on Tailscale and keep your Mac awake. This browser will remember the private address. Choose Save for rounds in My tools to use it offline.';
      $('connect').href = origin + '/connect';
      $('connect').hidden = false;
      return;
    }
    if (incoming && incoming[1] === 'save') {
      try { localStorage.setItem(key, host); } catch {}
    }
    if (hash === '#prepare' && saved()) {
      $('forget').hidden = true;
      $('connect').href = origin + '/';
      $('connect').textContent = 'Open My tools';
      try {
        const { prepare } = await import('/rounds.js');
        await prepare();
      } catch {
        $('title').textContent = 'Download interrupted';
        $('help').textContent = 'Check your connection and available storage. Reload to try again.';
        $('retry').onclick = () => { history.replaceState(null, '', '/my-tools.html#prepare'); location.reload(); };
        $('retry').hidden = false;
      }
      $('connect').hidden = false;
      return;
    }
    // An enrolled browser can open its private service worker even offline.
    // Top-level navigation keeps the private response out of the public origin
    // and avoids third-party frames and cross-origin reads.
    location.replace(origin + '/');
  }
  start().catch(home);
})();
