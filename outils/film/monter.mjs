// Monte les deux prises : vidéos, images d'attente et repères du site.
//   node outils/film/monter.mjs       il faut ffmpeg (ou FFMPEG=chemin)
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const chemin = (u) => fileURLToPath(new URL(u, import.meta.url))
const FFMPEG = process.env.FFMPEG || 'ffmpeg'
const IPS = 30
const demo = {}

async function monter(cle, prise, nom, taille) {
  const lire = (f) => readFileSync(chemin(`prises/${prise}/${f}`))
  const { duree, reperes } = JSON.parse(lire('reperes.json'))
  // Le navigateur n'envoie une image que si l'écran change : on répète la dernière pour une cadence exacte.
  const images = []
  let t = 0
  for (const ligne of String(lire('liste.txt')).split('\n')) {
    if (ligne.startsWith('file')) images.push({ t, nom: ligne.slice(6, -1) })
    else if (ligne) t += Number(ligne.split(' ')[1])
  }
  const sortie = chemin(`../../src/assets/demo/${nom}`)
  const f = spawn(FFMPEG, ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', IPS, '-c:v', 'mjpeg', '-i', '-', '-vf', `scale=${taille}:flags=lanczos:out_range=tv,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-g', IPS, '-color_range', 'tv', '-movflags', '+faststart', '-an', `${sortie}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] })
  const fini = once(f, 'close')
  for (let i = 0; i < Math.floor(duree * IPS); i++) {
    const image = images.findLast((x) => x.t <= i / IPS) ?? images[0]
    if (!f.stdin.write(lire(image.nom))) await once(f.stdin, 'drain')
  }
  f.stdin.end()
  const [code] = await fini
  if (code) throw new Error(`ffmpeg a échoué pour ${nom}`)
  spawnSync(FFMPEG, ['-v', 'error', '-y', '-i', `${sortie}.mp4`, '-frames:v', '1', '-q:v', '4', `${sortie}.jpg`], { stdio: 'inherit' })

  const arrondi = (n, d) => Number(n.toFixed(d))
  demo[cle] = {
    duree: arrondi(duree, 2),
    chapitres: reperes.filter((r) => r.chap).map((r, i) => (i ? arrondi(r.t, 2) : 0)),
    vues: reperes.filter((r) => r.vue).map((r) => [arrondi(r.t, 2), ...r.vue.map((v) => arrondi(v, 4))])
  }
  console.log(`${nom}.mp4 : ${demo[cle].duree} s, ${demo[cle].chapitres.length} chapitres`)
}

await Promise.all([monter('ordinateur', 'film', 'demo', '2160:1350'), monter('telephone', 'film-tel', 'demo-tel', '780:1520')])
const json = JSON.stringify({ ordinateur: demo.ordinateur, telephone: demo.telephone }, null, 2)
writeFileSync(chemin('../../src/donnees/demo.json'), json.replace(/\[\s+([-\d.,\s]+?)\s+\]/g, (_, n) => `[${n.replace(/\s+/g, ' ')}]`) + '\n')
