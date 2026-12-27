// Filme la démo de l'accueil : la vraie application, avec des données de démonstration.
//   node outils/film/filmer.mjs        ordinateur
//   node outils/film/filmer.mjs tel    téléphone
//   ESSAI=1 …                          répétition : s'arrête après « Prêt » et garde des captures
// Tout est joué au ralenti (V = 2) puis remis à vitesse normale au montage : l'image reste fluide.
// Une vue est un point visé et un zoom ; ils partent dans src/donnees/demo.json avec les chapitres.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
const ici = fileURLToPath(new URL('.', import.meta.url)).replaceAll('\\', '/').replace(/\/$/, '')
const SEANCE = process.env.SEANCE || `${ici}/../../../Seance`
const { demarrer } = await import(pathToFileURL(`${SEANCE}/test/faux.js`))
mkdirSync(`${ici}/prises`, { recursive: true })
const TEL = process.argv[2] === 'tel'
let infosBase = ''
const vrai = globalThis.fetch
globalThis.fetch = (u, o) => { const a = String(u?.url ?? u)
  if (/^http:\/\/127\.0\.0\.1:\d+\/films\//.test(a) && infosBase) return vrai(a.replace(/^http:\/\/[^/]+/, infosBase), o)
  if (/series\/lookup/.test(a)) return Promise.resolve(new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } }))
  if (/\/api\/v\d\/(search|indexer)/.test(a)) return vrai(u, o).then(async (r) => new Response((await r.text()).replaceAll('Bibliothèque libre', 'Public Domain Library'), { status: r.status, headers: r.headers }))
  return vrai(u, o) }
const s = await demarrer({ port: 0, systeme: false })
const L = [['nosferatu','Nosferatu',1922],['caligari','The Cabinet of Dr. Caligari',1920],['general','The General',1926],['metropolis','Metropolis',1927],['clayface','Clayface',2026],['kid','The Kid',1921],['nuit','Night of the Living Dead',1968],['lune','A Trip to the Moon',1902]]
const base = s.d.films[0], Go = 1024 ** 3
s.d.films = L.map(([k, title, year], i) => ({ ...base, id: i + 1, tmdbId: 1001 + i, imdbId: 'tt000' + (1001 + i), title, year, overview: '', added: `2026-12-${20 - i}T10:00:00Z`, images: [{ coverType: 'poster', remoteUrl: `https://image.tmdb.org/t/p/original/${k}.jpg` }], hasFile: true,
  movieFile: { path: `C:\\Media\\films\\${title}\\${title}.mkv`, relativePath: `${title}.mkv`, size: 4.2 * Go, quality: { quality: { name: 'Bluray-1080p' } }, mediaInfo: { subtitles: 'eng' } } }))
s.d.series = []; s.d.fileSeries = []
import { createServer } from 'node:http'
const infos = { Images: [{ CoverType: 'Fanart', Url: 'https://image.tmdb.org/t/p/original/clayfacefond.jpg' }], Translations: [{ Language: 'en-US', Overview: 'A rising Hollywood actor is disfigured by a crime boss. An experimental treatment gives him his face back, then slowly takes everything else.' }], Credits: { Crew: [{ Job: 'Director', Name: 'James Watkins' }], Cast: [["Tom Rhys Harries", "Matt Hagen", "harries"], ["Naomi Ackie", "Caitlyn Corr", "ackie"], ["Eddie Marsan", "Frank Fitzpatrick", "marsan"], ["Max Minghella", "John Borrelli", "minghella"]].map(([Name, Character, k]) => ({ Name, Character, Images: [{ CoverType: 'Headshot', Url: `https://image.tmdb.org/t/p/original/${k}.jpg` }] })) } }
const dt = createServer((q, r) => r.end(JSON.stringify(infos))).listen(0, '127.0.0.1'); await new Promise((r) => dt.on('listening', r))
infosBase = `http://127.0.0.1:${dt.address().port}`
const metro = s.d.films.find((x) => x.title === 'Clayface'), autres = s.d.films.filter((x) => x !== metro)
const nu = { ...metro, id: 0, hasFile: false, movieFile: undefined, status: 'released', runtime: 109, originalLanguage: { name: 'English' }, genres: ['Horror', 'Thriller', 'Science Fiction'], overview: infos.Translations[0].Overview }
s.d.fichesFilms = [nu]
s.d.flux = new Proxy({}, { get: (_, k) => { const q = String(k); if (q.startsWith('2000:Clayface')) return [['Clayface.2026.MULTi.1080p.BluRay', 9.8, 40], ['Clayface.2026.1080p.WEB-DL', 4.1, 22], ['Clayface.2026.720p.WEB-DL', 1.6, 12]]
  const f = q.startsWith('2000:') && s.d.decouverte.find((x) => q.slice(5).toLowerCase().startsWith(x.title.toLowerCase().slice(0, 8))); return f ? [[f.title.replace(/ /g, '.') + '.' + f.year + '.MULTi.1080p.BluRay', 2.4 + f.title.length / 5, 30]] : [] } })
const autre = (k, title, year, g, i) => ({ tmdbId: 1500 + i, title, year, status: 'released', isTrending: true, isPopular: true, genres: g, images: [{ coverType: 'poster', remoteUrl: `https://image.tmdb.org/t/p/original/${k}.jpg` }] })
s.d.decouverte = [['clayface','Clayface',2026,['Horror','Thriller']],['caligari','The Cabinet of Dr. Caligari',1920,['Horror']],['general','The General',1926,['Comedy']],['metropolis','Metropolis',1927,['Drama','Science Fiction']],['kid','The Kid',1921,['Comedy','Drama']],['nosferatu','Nosferatu',1922,['Horror']],['nuit','Night of the Living Dead',1968,['Horror']],['lune','A Trip to the Moon',1902,['Science Fiction']]].map((x, i) => autre(...x, i))
s.d.programme = []
const h = 'A'.repeat(40), h2 = 'B'.repeat(40)
const enCours = (id, dl, t, p, m) => { s.d.file.push({ id: 10 + id, movieId: id, downloadId: dl, title: t, size: 2 * Go, sizeleft: 2 * Go * (1 - p), timeleft: `00:${m}:00`, status: 'downloading', trackedDownloadState: 'downloading' }); s.d.torrents.push({ hash: dl.toLowerCase(), name: t, progress: p, dlspeed: 5.4 * 1024 ** 2, eta: m * 60, state: 'downloading', size: 2 * Go, ratio: 0 }) }
const depart = () => { s.d.films = autres; s.d.file = []; s.d.torrents = []; enCours(8, h, 'Le.Voyage.dans.la.Lune.1902.1080p', .66, '07') }
process.on('uncaughtException', (e) => { console.log(e); fin() }); process.on('unhandledRejection', (e) => { console.log(e); fin() })
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${TEL ? 9395 : 9394}`, '--hide-scrollbars', `--force-device-scale-factor=${TEL ? 2 : 1.5}`, '--window-size=1500,1050', `--user-data-dir=${tmpdir()}/seance-film${TEL ? '-tel' : ''}`, 'about:blank'], { stdio: 'ignore' })
const fin = () => { chrome.kill(); process.exit() }
setTimeout(fin, 190000)
let t; for (let i = 0; i < 40 && !t; i++) { await new Promise((r) => setTimeout(r, 250)); t = await fetch(`http://127.0.0.1:${TEL ? 9395 : 9394}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page')).catch(() => null) }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r))
let n = 0; const att = {}
const cdp = (method, params = {}) => new Promise((r) => { att[++n] = r; ws.send(JSON.stringify({ id: n, method, params })) })
ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) att[m.id]?.(m.result ?? m.error)
  if (m.method === 'Fetch.requestPaused') { const k = /\/(\w+)\.jpg/.exec(m.params.request.url)?.[1]; let b = null; try { b = readFileSync(`${ici}/images/${k}.jpg`).toString('base64') } catch {}
    b ? cdp('Fetch.fulfillRequest', { requestId: m.params.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'image/jpeg' }], body: b }) : cdp('Fetch.failRequest', { requestId: m.params.requestId, errorReason: 'Failed' }) } }
await cdp('Fetch.enable', { patterns: [{ urlPattern: 'https://*' }] }); await cdp('Page.enable')

const [w, hh, dsf] = TEL ? [390, 760, 2] : [1440, 900, 1.5]
const dort = (ms) => new Promise((r) => setTimeout(r, ms)), V = 2, d_ = (ms) => dort(ms * V)
const ev = async (e) => { const r = await cdp('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) console.log('JS', r.exceptionDetails.exception?.description?.slice(0, 200)); return r.result?.value }
const env = (chemin, corps, method = 'POST') => vrai(s.base + '/api/' + chemin, { method, headers: { 'Content-Type': 'application/json', Origin: s.base, 'X-Seance': '1' }, body: JSON.stringify(corps) }).then((r) => r.status)
console.log('qb', await env('qbittorrent/connexion', { utilisateur: 'admin', motDePasse: 'bon' }), 'langues', await env('reglages/langues', { sousTitres: ['eng'], audio: [], originale: true, retirer: false }, 'PUT'))
const biblio = s.d.films.filter((x) => ['The General', 'The Cabinet of Dr. Caligari', 'Nosferatu'].includes(x.title)); s.d.file = []; s.d.torrents = []
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('seance.interface','en');localStorage.setItem('seance.notes','tmdb')` })
await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: hh, deviceScaleFactor: 0, mobile: TEL })
// Découvrir se remplit une première fois hors caméra.
s.d.films = biblio; await cdp('Page.navigate', { url: s.base + '/#/decouvrir' }); await dort(7000)
await cdp('Page.navigate', { url: 'about:blank' }); await cdp('Page.navigate', { url: s.base + '/' }); await dort(2500)
await ev(`(()=>{const c=document.createElement('div');c.id='cur';c.style.cssText='position:fixed;z-index:2147483647;left:0;top:0;pointer-events:none;transform:translate(${w * .62}px,${hh * .8}px);transition:transform .75s cubic-bezier(.45,.05,.2,1)';
c.innerHTML=${TEL} ? '<i style="position:absolute;left:-17px;top:-17px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.28);box-shadow:0 0 0 1.5px rgba(255,255,255,.65)"></i>' : '<svg viewBox="0 0 24 24" width="30" height="30" style="position:absolute;left:-6px;top:-4px"><path d="M5 3.5 5 19 9.2 15.2 12 21.3 14.7 20 12 14.1 17.6 14z" fill="#fff" stroke="#0b0b0c" stroke-width="1.2" stroke-linejoin="round"/></svg>';document.documentElement.append(c)})()`)
await cdp('Animation.enable'); await cdp('Animation.setPlaybackRate', { playbackRate: 1 / V })
const dos = `${ici}/prises/film${TEL ? '-tel' : ''}${process.env.ESSAI ? '-essai' : ''}`; rmSync(dos, { recursive: true, force: true }); mkdirSync(dos)
const images = []; let t0 = 0; const reperes = []
const avant = ws.onmessage
ws.onmessage = (m) => { const j = JSON.parse(m.data); if (j.method === 'Page.screencastFrame') { cdp('Page.screencastFrameAck', { sessionId: j.params.sessionId }); images.push([j.params.metadata.timestamp, images.length]); writeFileSync(`${dos}/${images.length - 1}.jpg`, Buffer.from(j.params.data, 'base64')) } else avant(m) }
const temps = () => (Date.now() / 1000 - t0) / V
// Où est un élément : son sélecteur est une expression JS qui le rend.
const ou = (e) => ev(`(()=>{const x=${e};if(!x)return null;const r=x.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]})()`)
const vue = (x, y, z) => reperes.push({ t: temps(), vue: [x / w, y / hh, z] })
const chap = (n) => reperes.push({ t: temps(), chap: n })
let souris = [w * .62, hh * .8]
const aller = async (e, dx = 0) => { const hors = await ev(`(()=>{const x=${e};if(!x)return '';const r=x.getBoundingClientRect();return (r.top<0||r.bottom>innerHeight?'v':'')+(r.left<0||r.right>innerWidth?'h':'')})()`)
  if (hors?.includes('h')) await glisserX(e); if (hors?.includes('v')) await glisser(e, hh * .45)
  const r = await ou(e); if (!r) { console.log('ABSENT', e); return false } souris = [r[0] + dx, r[1]]; await ev(`document.getElementById('cur').style.transform='translate(${souris[0]}px,${souris[1]}px)'`); await d_(820); await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: souris[0], y: souris[1] }); await d_(120); return true }
const clic = async (e, dx) => { if (!(await aller(e, dx))) return; await ev(`(()=>{const o=document.createElement('i');o.style.cssText='position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:2px solid #f0a640';document.getElementById('cur').append(o);o.animate([{transform:'scale(.4)',opacity:1},{transform:'scale(1.7)',opacity:0}],{duration:450}).onfinish=()=>o.remove()})()`)
  const [x, y] = souris; for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }) }
const DESSUS = `(x=>{const r=x.getBoundingClientRect();if(!r.width)return false;const X=r.left+r.width/2,Y=r.top+r.height/2;if(X<0||Y<0||X>innerWidth||Y>innerHeight)return true;const e=document.elementFromPoint(X,Y);return !!e&&(x.contains(e)||e.contains(x))})`
const T = (sel, re) => `[...document.querySelectorAll('${sel}')].filter(${DESSUS}).find(x=>${re}.test((x.getAttribute('aria-label')||'')+' '+x.textContent))`
const glisser = async (e, haut, duree = 1700) => { const dy = await ev(`(()=>{const x=${e};if(!x)return 0;let p=x.parentElement;while(p&&!(p.scrollHeight>p.clientHeight+5&&/auto|scroll/.test(getComputedStyle(p).overflowY)))p=p.parentElement;p=p||document.scrollingElement;const but=Math.max(0,Math.min(p.scrollHeight-p.clientHeight,p.scrollTop+x.getBoundingClientRect().top-${haut})),a=p.scrollTop,D=${duree * V},t=performance.now();p.style.scrollBehavior='auto';document.documentElement.style.scrollBehavior='auto';if(Math.abs(but-a)<4)return 0;const h=setInterval(()=>{const k=Math.min(1,(performance.now()-t)/D),q=k*k*k*(k*(6*k-15)+10);p.scrollTop=a+(but-a)*q;if(k>=1)clearInterval(h)},8);window.gl=()=>p.scrollTop+'/'+but+' '+p.localName+'.'+p.className;return Math.round(but-a)})()`); if (dy) { console.log('glisse', dy, 'px'); await d_(duree + 150); console.log('arrivé', await ev('gl()')) } }
const glisserX = async (e, duree = 900) => { const dx = await ev(`(()=>{const x=${e};if(!x)return 0;let p=x.parentElement;while(p&&!(p.scrollWidth>p.clientWidth+5&&/auto|scroll/.test(getComputedStyle(p).overflowX)))p=p.parentElement;if(!p)return 0;const r=x.getBoundingClientRect(),a=p.scrollLeft,but=Math.max(0,Math.min(p.scrollWidth-p.clientWidth,a+r.left+r.width/2-innerWidth/2)),D=${duree * V},t=performance.now();p.style.scrollBehavior='auto';if(Math.abs(but-a)<4)return 0;const h=setInterval(()=>{const k=Math.min(1,(performance.now()-t)/D);p.scrollLeft=a+(but-a)*k*k*(3-2*k);if(k>=1)clearInterval(h)},8);return Math.round(but-a)})()`); if (dx) await d_(duree + 100) }
const metroFilm = { ...metro, id: 99, hasFile: false, movieFile: undefined, monitored: true, added: new Date().toISOString() }
const m = (p, reste) => { s.d.file = p >= 1 ? [{ id: 5, movieId: 99, downloadId: h2, title: 'Clayface.2026.MULTi.1080p.BluRay', size: 9.8 * Go, sizeleft: 0, status: 'completed', trackedDownloadState: 'importPending' }] : [{ id: 5, movieId: 99, downloadId: h2, title: 'Clayface.2026.MULTi.1080p.BluRay', size: 9.8 * Go, sizeleft: 9.8 * Go * (1 - p), timeleft: `00:0${reste}:00`, status: 'downloading', trackedDownloadState: 'downloading' }]
  s.d.torrents = [{ hash: h2.toLowerCase(), name: 'Clayface', progress: p, dlspeed: p >= 1 ? 0 : 38 * 1024 ** 2, eta: reste * 60, state: p >= 1 ? 'uploading' : 'downloading', size: 9.8 * Go, ratio: 0 }] }
const journal = (etat) => appendFileSync(s.application.journal, JSON.stringify({ date: new Date().toISOString(), filmId: 99, etat, source: 'OpenSubtitles', synchro: .94 }) + '\n')

await cdp('Page.startScreencast', { format: 'jpeg', quality: 92 }); t0 = Date.now() / 1000
chap('Search'); vue(w / 2, hh / 2, 1); await d_(700)
const champ = `document.querySelector('main input')`, c0 = await ou(champ)
vue(w / 2, 0, TEL ? 1 : 1.35); await clic(champ, TEL ? -60 : -120); await d_(450)
await cdp('Animation.enable', {}); await cdp('Animation.setPlaybackRate', { playbackRate: .22 })
for (const c of 'Clayface') { await cdp('Input.insertText', { text: c }); await d_(95 + Math.random() * 70) }
vue(TEL ? w / 2 : 420, 0, TEL ? 1 : 1.35); await d_(500); await cdp('Animation.setPlaybackRate', { playbackRate: .5 })
await d_(500); const aff = `[...document.querySelectorAll('main img')].find(x=>x.src.includes('clayface'))`
await d_(1100)
await clic(aff); await d_(250); chap('Pick a version'); vue(w / 2, hh / 2, 1); await d_(1300)
if (process.env.ESSAI) { writeFileSync(`${ici}/prises/fiche${TEL ? '-tel' : ''}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64')); console.log('titres', JSON.stringify(await ev(`[...document.querySelectorAll('h2,h3')].map(x=>[x.textContent,Math.round(x.getBoundingClientRect().top)])`))) }
await d_(1000)
await glisser(`[...document.querySelectorAll('h2,h3')].filter(x=>/Versions/.test(x.textContent)).at(-1)`, TEL ? 330 : 510, 2200); vue(TEL ? w / 2 : 480, TEL ? 0 : hh, TEL ? 1 : 1.2); await d_(1800)
await clic(T('button', '/^\\s*Add/')); await d_(500)
s.d.films = [metroFilm, ...biblio]; m(.02, 6); await d_(1000); vue(w / 2, hh / 2, 1); await d_(500); await glisser(`[...document.querySelectorAll('h2,h3')].filter(x=>/^Cast/.test(x.textContent)).at(-1)`, hh * .42, 2400); vue(TEL ? w / 2 : 480, TEL ? 0 : hh * .7, TEL ? 1 : 1.25); await d_(1900); vue(w / 2, hh / 2, 1)
if (process.env.ESSAI) writeFileSync(`${ici}/prises/cast${TEL ? '-tel' : ''}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
console.log('fiche :', await ev(`[...document.querySelectorAll('button,a')].filter(x=>x.getClientRects().length).map(x=>x.textContent.trim().slice(0,24)).join(' | ')`))
await clic(T('button,a', '/^\\s*(Back|Close)/')); await d_(700)
await clic(T('nav a,header a', '/Arrivals|Incoming|Arriv/')); await d_(300); chap('Watch it arrive'); await d_(500)
const lig = await ou(aff.replace('main img', 'main img')); vue(w / 2, 0, TEL ? 1 : 1.4)
for (const [p, r] of [[.14, 5], [.31, 4], [.5, 3], [.69, 2], [.88, 1]]) { m(p, r); await d_(850) }
m(1, 0); await d_(500)
s.d.films = [{ ...metroFilm, hasFile: true, movieFile: { path: 'C:\\Media\\films\\Clayface\\Clayface.mkv', relativePath: 'Clayface.mkv', size: 9.8 * Go, quality: { quality: { name: 'Bluray-1080p' } }, mediaInfo: { subtitles: '' } } }, ...biblio]; journal('debut'); await d_(1500); s.d.file = []; s.d.torrents = [{ ...s.d.torrents[0], state: 'pausedUP', ratio: 1.1 }]; await d_(2100)
s.d.films[0].movieFile.mediaInfo.subtitles = 'eng'; journal('merged'); await d_(900)
vue(w / 2, hh / 2, 1); await d_(300); await clic(T('nav a,header a', '/Library/')); await d_(300); chap('Ready to watch'); await d_(500)
await ev(`(()=>{const i=document.querySelector('main input');if(i&&i.value){[...document.querySelectorAll('main button')].find(b=>/clear/i.test(b.getAttribute('aria-label')||''))?.click()}})()`); await d_(500)
const prete = `[...document.querySelectorAll('main article img, main li img, main button img, main a img')].find(x=>x.src.includes('clayface')&&x.getBoundingClientRect().width>90&&getComputedStyle(x).filter==='none'&&!x.closest('[aria-hidden=true]'))`; console.log('candidates', JSON.stringify(await ev(`[...document.querySelectorAll('main img')].filter(x=>x.src.includes('clayface')).map(x=>[x.closest('article,li,button,a')?.localName,x.className,x.parentElement.className,Math.round(x.getBoundingClientRect().top)])`)))
const p0 = await ou(prete); console.log('affiche', p0); await glisser(prete, hh * .6, 2200)
const p1 = await ou(prete); console.log('affiche prête', p1); if (p1) vue(TEL ? w / 2 : 480, hh * .55, TEL ? 1 : 1.25); await d_(1700)
if (process.env.ESSAI) { writeFileSync(`${ici}/prises/essai.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64')); fin() }
vue(w / 2, hh / 2, 1); await d_(700)
await clic(T('nav a,header a', '/Discover/')); await d_(300); chap('Discover'); await d_(700)
vue(TEL ? w / 2 : 600, 0, TEL ? 1 : 1.25); await d_(700); await aller(`[...document.querySelectorAll('main img')].find(x=>x.src.includes('caligari'))`); await d_(1300)
vue(w / 2, hh / 2, 1); await d_(300); await clic(`document.querySelector('header a[href*="parametres"],a[href*="parametres"]')`); await d_(500)
await clic(T('a', '/Languages|subtitles/i')); await d_(300); chap('Subtitles'); vue(TEL ? w / 2 : 905, 0, TEL ? 1 : 1.4); await d_(900)
console.log('langues :', await ev(`[...document.querySelectorAll('main button,main select')].map(x=>x.localName+':'+x.textContent.trim().slice(0,40)).join(' | ')`))
await clic(T('main button', '/(Another|Other|Add).*language/i')); await d_(700); console.log('menu :', await ev(`[...document.querySelectorAll('main button,main select,[role=option],[role=menuitem]')].map(x=>x.localName+':'+x.textContent.trim().slice(0,20)).slice(0,30).join(' | ')`))
await clic(T('button,[role=option],[role=menuitem]', '/^\\s*(French|Spanish)/')); await d_(1200)
vue(w / 2, hh / 2, 1); await d_(300); await clic(T('a', '/Diagram|Schema|How it/i')); await d_(300); chap('Under the hood'); vue(TEL ? w / 2 : 910, hh * .55, TEL ? 1 : 1.36); await d_(1100)
console.log('schéma', await ev(`(()=>{const x=[...document.querySelectorAll('main *')].filter(x=>/^qBittorrent/.test(x.textContent))[0];return x&&x.outerHTML.slice(0,220)})()`)); await clic(`[...document.querySelectorAll('main *')].filter(x=>/^qBittorrent/.test(x.textContent)&&x.getBoundingClientRect().width>20)[0]`); await d_(1900); vue(w / 2, hh / 2, 1); await d_(800)
const duree = temps(); await cdp('Page.stopScreencast')
writeFileSync(`${dos}/reperes.json`, JSON.stringify({ duree, reperes }))
const debut = images[0][0]; let l = ''; images.forEach(([ts, k], i) => { const f = images[i + 1]?.[0] ?? t0 + duree * V; l += `file '${k}.jpg'\nduration ${Math.max(.001, (f - ts) / V).toFixed(4)}\n` }); l += `file '${images.at(-1)[1]}.jpg'\n`
writeFileSync(`${dos}/liste.txt`, l); console.log('images', images.length, 'durée', duree.toFixed(1), 'décalage', ((debut - t0) / V).toFixed(3)); fin()
