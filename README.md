# Isla Perseo — Aventuras de la Nena

Juego 3D en el navegador (Three.js), Capítulo I completo. Proyecto de Jose,
desarrollado en equipo: Nyx desarrolla las mejoras, Ren las supervisa y prueba,
y Jose da el visto bueno final.

## Cómo jugar

- **Forma rápida:** abre `Isla-Perseo-doble-clic.html` con doble clic. Es el
  juego completo en un solo archivo, con todo incrustado.
- **Forma de desarrollo:** sirve la carpeta con un servidor local (en Windows,
  doble clic en `JUGAR.bat`, necesita Python) y abre `index.html`. No abras
  `index.html` con `file://`: el navegador bloquea los módulos y los modelos.

## Estructura

- `index.html` — el juego (fuente principal).
- `lib/` — Three.js y addons (postprocesado, GLTFLoader).
- `models/` — modelos GLB (nena, nene, golem, dragón, demonio, hacha, árbol,
  dragón mascota). Los `.glb` son binarios y no se suben por el conector de
  GitHub: viven en la carpeta compartida de Drive «Isla Perseo», dentro de
  `Isla-Perseo-fuente.zip`. Descárgalos de ahí para desarrollar con la fuente.
- `build-single.mjs` — genera `Isla-Perseo-doble-clic.html` desde la fuente.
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
