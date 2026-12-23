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
humanidad" que pide gestos reales por cámara (MediaPipe) y nunca
aprueba. Este repo **no tiene lógica propia** — solo enlaza a la app real y
al repositorio. Next.js 16 con `output: 'export'`, deploy automático a
GitHub Pages en cada push a `master`
(https://lorengrz.github.io/landing-humandetector/).

Repo hermano del mismo patrón (landing estática + app aparte): también hay
`landing-booklibre`, `landing-frauddetector`, `landing-prioria`,
`landing-serverlessscanner`, `landing-studyquest`.

## Diseño (molde de la landing de truco, 2026-12-22)

A pedido de Loren (2026-12-22: la versión con taste-skill "no tiene
sentido"; la quiere "como la de truco, así bien sencilla"), la página sigue
el molde de `landing-anotadortruco`: rama `feat/landing-sencilla`. Se
mantienen el logo de huella (`components/Logo.tsx`, `FingerprintMark`), la
captura `public/verify.png` y la acción principal "Ver el código" (al repo).

- **Secciones:** header (huella + nombre, que en el celular se oculta, y el
  botón), hero (h1, bajada, botón, una línea de dato y `verify.png` en
  `components/Shot.tsx`), `#como-funciona` ("Una verificación en 3 pasos":
  lo que vive el visitante frente a la cámara), `#funciones` ("Lo que trae
  HumanDetector", 4 tarjetas) y el cierre con footer en una pantalla
  ("Proyecto de portfolio de Lorenzo Graizzaro." + "Ver el portfolio"). No
  hay sección de capturas: `verify.png` es la única captura real.
- **Solo contenido real:** cada dato sale del código de
  `LorenGrz/HumanDetector`: los pasos de `frontend/components/`
  (`WelcomeScreen`, `VerifierPanel`, `RevealScreen`, `VerifierApp`) y las
  tarjetas y la línea del hero de `backend/challenge.py` (10 pasos, 3 de 7
  tipos de gesto reales, reloj de 9 s a 4 s, 15 acusaciones). El código puede
  aprobar 1 de cada 5 veces con movimiento suficiente, pero Loren eligió
  (2026-12-22) que la página diga "nunca aprueba", como el README de la app; el intervalo de sospechas de `backend/main.py`. Sin
  maquetas de la UI, diagramas, stack, cifras ni métricas inventadas. La
  app no está online (`lorengrz.github.io/HumanDetector/` da 404), por eso
  la acción principal es el repo.
- **Estilos:** Tailwind CSS 3 (`tailwind.config.ts` con la paleta de
  `frontend/app/globals.css` de la app: fondo `#0a0a0a`, superficie
  `#141414`, tinta `#f2f2f2`, gris `#8a8a8a`, verde `#00ff66`, rojo
  `#ff4d4d`) y las fuentes de la app con `next/font/google` (Geist y Geist
  Mono). `app/globals.css` define los tokens que lee la capa de movimiento,
  las secciones de una pantalla (`.section` con `--h`/`--hm`) y los botones
  (píldoras en Geist Mono, como los de la app).
- **Kit taste:** solo la capa de movimiento, `public/assets/motion/`
  (copias sin tocar), cargada por `components/KitMotion.tsx` después de la
  hidratación, y el script `ENTER` de `app/layout.tsx`. Nada más del kit.
- **Rutas:** `basePath` solo bajo GitHub Actions (`next.config.js`, con
  `env: { GITHUB_ACTIONS }`); todo archivo de `public/` se prefija con
  `BASE` de `lib/base.ts`.
- **Pendiente:** `public/share.jpg` (la `og:image`) es una captura de la
  landing taste vieja, con una tarjeta de pasos que no es de la app; hay
  que regenerarla desde un build de esta versión.

## Última revisión

2026-12-22 — rehecha con el molde de la landing de truco a pedido de Loren
(sección "Diseño"): se fueron el kit taste salvo la capa de movimiento,
los diagramas, el stack, las cifras y el menú; vuelve Tailwind 3.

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
