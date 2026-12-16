# AGENTS.md

Single source of truth for humans and AI agents working on this repo. Moved here from CLAUDE.md on 2026-10-10 by `project-init`'s adopt mode - if this file and the code disagree, the code wins, fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

# Contexto del proyecto

Landing estática de portfolio para **HumanDetector** (repo aparte,
`LorenGrz/HumanDetector`): una instalación satírica de "verificación de
humanidad" que pide gestos reales por cámara (MediaPipe) y casi nunca
aprueba. Este repo **no tiene lógica propia** — solo enlaza a la app real y
al repositorio. Next.js 16 con `output: 'export'`, deploy automático a
GitHub Pages en cada push a `master`
(https://lorengrz.github.io/landing-humandetector/).

Repo hermano del mismo patrón (landing estática + app aparte): también hay
`landing-booklibre`, `landing-frauddetector`, `landing-prioria`,
`landing-serverlessscanner`, `landing-studyquest`.

## Diseño (taste-skill, 2026-12-15)

Rediseño completo con la skill `design-taste-frontend` (tasteskill 2.5),
rama `feat/taste-redesign`. Se mantienen la marca (nombre, logo de huella
`fingerprint` y colores: fondo `#0a0a0a`, superficie `#141414`, tinta
`#f2f2f2`, verde `#00ff66`, gris `#8a8a8a`), la captura `public/verify.png`,
los hechos del copy y los links (repo de GitHub y el mail).

- **Kind:** software (`data-type`, `page-type` y `site-kind` = software).
- **Deal:** hero `collage` (la captura real cortada por el marco sobre el
  fondo `sage`), nav `nav-mega` (un menú chico de columnas), close `close-type`, footer
  `footer-dark`, ritmo `space`, botones `solid`, tipografía `urbanist`
  (Urbanist + DM Mono), radio `soft`, sin efecto shader. Paleta: los colores
  de la marca vía `start.mjs brand` (no se repartió paleta). El momento es
  `counter-rolls` en la fila de cifras de `#veredicto` (10 pasos, 1/5, 0
  frames). La marca `stack` que salió en el reparto se reemplazó por el logo
  propio.
- **Secciones:** hero, `#funciona` (una fila: diagrama `lanes` del plan de
  10 pasos, que es el loop, y diagrama `hub` del contenedor en AWS, quieto con
  `data-dg-still`), `#veredicto` (statement + cifras), `#stack` (mosaico de
  íconos reales) y `footer.closing`. En el teléfono hay `nav.actionbar` con la
  acción principal ("Ver el código", al repo).
- **Solo contenido real (2026-12-16):** la página no lleva maquetas de la UI
  de la app (fragmentos `data-ui` del kit, ventanas o tarjetas inventadas) ni
  datos que el código de `LorenGrz/HumanDetector` no respalde. La única
  captura es `public/verify.png`: pantalla real de la app en el paso 1 ("Abrí
  la boca"), que ya estaba en el repo. La app no está online
  (`lorengrz.github.io/HumanDetector/` da 404), así que no hay otras capturas.
  Los dos diagramas solo nombran el flujo y el stack reales (`challenge.py`,
  `backend/deploy/`). Pendiente: `public/share.jpg` (la `og:image`) es una
  captura de la landing vieja y todavía muestra la tarjeta de pasos del hero;
  hay que regenerarla desde un build.
- **Cómo está armado:** el markup vive en `app/page.tsx` con las clases del
  kit; el kit está copiado **sin cambios** en `public/assets/` y se carga como
  archivos sueltos (nunca bundleado: el gate compara cada archivo con el de la
  skill y falla si difiere). Los estilos van como `<link>` en `app/layout.tsx`;
  los scripts del kit los agrega `components/KitScripts.tsx` **después** de la
  hidratación de React (si corrieran antes, React encontraría otro DOM y lo
  re-renderizaría, perdiendo lo que hizo el kit). El CSS propio y el `:root`
  impreso por `start.mjs brand` están en `public/page.css`. Las rutas son
  relativas (`assets/...`, `verify.png`): el export es una sola página en la
  raíz del sitio, así que resuelven bajo el `basePath` de GitHub Pages y en
  local. Tailwind se quitó (era un segundo sistema de estilos y su preflight
  pisaba al kit).
- **Íconos:** reales, de `icons.mjs` de la skill, en `public/assets/icons/`
  (procedencia en `icons-credits.json`). Si se nombra un ícono nuevo en la
  página (un `data-icon` o un nodo de diagrama), correr el scan de abajo.
- **Copy:** reescrito con `copy.md`/`copy-voice.md` de la skill, mismos
  hechos; no se agrega nada que no estuviera en la landing. El mail se enlaza
  ("Escribime por mail") pero no se imprime (regla de la skill).

### Volver a correr el gate

Node 22 (como el CI) y Chrome/Edge. Desde la raíz del repo, con
`S=~/.claude/skills/design-taste-frontend`:

```bash
npm run build                                   # siempre antes del gate: chequea el export
node $S/scripts/icons.mjs scan out/index.html --out public/assets/icons --colour   # si cambió algún ícono, y rebuild
node $S/scripts/copy-lint.mjs out/index.html --kind software
node $S/scripts/gate.mjs --start out/index.html --root out --kind software \
  --category "verificador de humanidad satírico con detección de gestos por cámara" --primary "Ver el código"
node $S/scripts/gate.mjs out/index.html         # hasta GATE: PASS (3 rondas)
```

`.taste-skill/` (estado del gate, historiales del reparto, perfiles de
Chrome) y `shots/` no se commitean (`.gitignore`). Un FAIL que se juzgue
falso va a `.taste-skill/waivers.json` con su motivo.

## Última revisión

2026-12-16 — solo contenido real: se quitaron la tarjeta de pasos del hero,
la sección `#sesion` (ventana y terminal simuladas), el checklist y las
notificaciones de `#funciona` y la tarjeta de veredicto; se corrigió dónde
corre MediaPipe (backend) y lo de EC2.

2026-12-15 — rediseño con taste-skill (sección "Diseño"); se quitó Tailwind.

2026-09-04 — primera vez que se documenta en CLAUDE.md. De paso se agregó
`*.tsbuildinfo` al `.gitignore`.

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Branch names observed: fix/ (2) | this section | nothing (convention only) |
| PRs merged into `master` via merge commit (2 of last 6 commits are merges) | this section | nothing (convention only) |
| ~75% of the last 4 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
