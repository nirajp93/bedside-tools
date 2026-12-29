// This origin saves the same public files for everyone. It never asks for
// private topics. The private view manages its own encrypted copy separately.
const $ = id => document.getElementById(id);
const required = ['/', '/my-tools.html', '/my-tools.js', '/rounds.js', '/theme.js',
  '/search.js', '/labs.js', '/fonts/atkinson-hyperlegible-next.woff2',
  '/fonts/atkinson-hyperlegible-mono.woff2', '/fonts/source-serif-4.woff2'];
async function download(path) {
  const r = await fetch(path, {cache:'no-cache', redirect:'error',
    headers:{'X-BT-Prepare':'1'}, signal:AbortSignal.timeout(25000)});
  if (r.status !== 200 || !r.url.startsWith(location.origin + '/')) throw Error();
  const type = r.headers.get('content-type') || '';
  if (path.endsWith('.js') && !/javascript/.test(type)) throw Error();
  if (/\/$|\.html$/.test(path) && !type.includes('text/html')) throw Error();
  if (path.startsWith('/media/') && !type.startsWith('image/')) throw Error();
  if (path.endsWith('.woff2') && !/woff|font/.test(type)) throw Error();
  return r;
}
async function catalog() {
  const script = document.createElement('script');
  script.src = '/search.js';
  await new Promise((resolve,reject) => {
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  const tools = window.BT_SEARCH.TOOLS.filter(t => t.live).map(t => t.slug);
  if (!tools.length || tools.some(k => !/^[a-z0-9-]+$/.test(k))) throw Error();
  return tools.map(k => '/' + k + '/');
}
export async function prepare() {
  $('title').textContent = 'Saving tools for rounds';
  $('help').textContent = 'Keep this page open while the public tool pages and images download.';
  $('progress').hidden = false;
  $('progress').removeAttribute('value');
  $('retry').hidden = true;
  $('connect').hidden = true;
  $('retry').onclick = () => prepare();
  try {
    await navigator.serviceWorker.register('/sw.js');
    await Promise.race([navigator.serviceWorker.ready, new Promise((_,reject) => setTimeout(reject,25000))]);
    navigator.storage?.persist?.().catch(()=>{});
    const cache = await caches.open('bt-offline');
    await cache.put('/search.js',await download('/search.js'));
    const tools = await catalog();
    const media = await (await download('/offline-images.json')).json();
    if (!Array.isArray(media) || media.some(p => !/^\/media\/[\w-]+\/[\w-]+\.(?:webp|jpe?g|png|svg|gif)$/i.test(p))) throw Error();
    const files = [...required, ...tools, ...media];
    const queue = files.filter(p => p !== '/search.js');
    let done = 1, failed = 0;
    $('progress').max = files.length;
    $('progress').value = done;
    async function next() {
      while (queue.length && failed < 5) {
        const path = queue.shift();
        try {
          await cache.put(path, await download(path));
          $('progress').value = ++done;
          if (done % 10 === 0) $('help').textContent = done + ' of ' + files.length + ' files saved. Keep this page open.';
        } catch { failed++; }
      }
    }
    await Promise.all(Array.from({length:5},next));
    const saved = new Set((await cache.keys()).map(r => new URL(r.url).pathname));
    if (failed || files.some(p => !saved.has(p))) throw Error();
    $('title').textContent = 'Tool pages saved';
    $('help').textContent = tools.length + ' public tools and ' + media.length + ' images are ready offline in this browser. Videos and external links may need a connection.';
    $('connect').href += '#prepared';
  } catch {
    $('title').textContent = 'Download incomplete';
    $('help').textContent = 'Check your signal and free space, then try again. Some public tools may be unavailable offline.';
    $('retry').hidden = false;
  }
  $('progress').hidden = true;
  $('connect').hidden = false;
}
