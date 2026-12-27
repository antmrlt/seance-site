// Défilement amorti à la molette et vers les ancres. Au doigt, celui du téléphone est gardé.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
