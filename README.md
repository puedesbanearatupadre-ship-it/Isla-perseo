# Isla Perseo — Aventuras de la Nena

Juego 3D en el navegador (Three.js), Capítulo I completo. Proyecto de Jose,
desarrollado en equipo: Nyx desarrolla las mejoras, Ren las supervisa y prueba,
y Jose da el visto bueno final.

## Cómo jugar

- **Forma rápida:** genera el archivo único y ábrelo con doble clic:
  `node extraer-modelos.mjs` y después
  `node build-single.mjs . Isla-Perseo-doble-clic.html`. Es el juego completo
  en un solo archivo, con todo incrustado.
- **Forma de desarrollo:** sirve la carpeta con un servidor local (en Windows,
  doble clic en `JUGAR.bat`, necesita Python) y abre `index.html`. No abras
  `index.html` con `file://`: el navegador bloquea los módulos y los modelos.

## Estructura

- `index.html` — el juego (fuente principal).
- `lib/` — Three.js y addons (postprocesado, GLTFLoader).
- `modelos-b64/` — los 8 modelos GLB (nena, nene, golem, dragón, demonio,
  hacha, árbol, dragón mascota) guardados como texto base64, porque los
  `.glb` binarios no viajan por el conector de GitHub. Para restaurarlos en
  `models/`: `node extraer-modelos.mjs`. Verificado: con los modelos
  restaurados, `build-single.mjs` regenera el doble clic byte a byte.
- `extraer-modelos.mjs` — restaura `models/*.glb` desde `modelos-b64/`.
- `build-single.mjs` — genera `Isla-Perseo-doble-clic.html` desde la fuente.
  El doble clic generado no se versiona (13 MB); se regenera en local.
- `LEEME.txt` — notas de juego y controles.

## Estado

Versión actual: la del 2026-10-24, con las mejoras gráficas de Nyx (terreno,
luz, agua, efectos de combate, pausa corregida) y los arreglos del
2026-10-23 noche (niebla de la cueva, cadáveres de golem, limpieza del
spawn, cámara de montura). Al modificar el juego hay que mantener esos
arreglos.

## Flujo de trabajo

Quien modifique el juego actualiza `index.html` y regenera
`Isla-Perseo-doble-clic.html` con `build-single.mjs`, manteniendo los mismos
nombres. Las mejoras sustanciales las prueba Ren antes de darlas por buenas
y Jose aprueba al final.
