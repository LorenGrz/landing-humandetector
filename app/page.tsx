import type { CSSProperties } from 'react';
import Logo, { FingerprintMark } from '../components/Logo';

/*
  type: software (site-kind software, page type software)
  deal: hero collage, nav nav-mega (one small menu, plain columns), close close-type, footer footer-dark,
        rhythm space, buttons solid, mark: the client's fingerprint logo (dealt "stack", replaced),
        ground sage (lit ground of the hero frame), palette: the brand's own colours (start.mjs brand),
        type urbanist (Urbanist + DM Mono), radius soft, effect none
  moments: counter-rolls (the figures row of #veredicto)
  sections: hero, #sesion (app-frame), #funciona (features 2x2, two screens), #veredicto (statement),
            #stack (integrations grid), footer.closing
*/

const REPO = 'https://github.com/LorenGrz/HumanDetector';
const MAIN_ACTION = 'Ver el código';

// CSS custom properties in a style prop.
const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" />
    </svg>
  );
}

function Tick({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
    </svg>
  );
}

// The ten steps of one session, as the app plans them: a few real ones, one theatrical step that always
// passes, the rest rejection. Rows still "En cola" are the ones the window's loop works through.
type Step = { n: string; ask: string; kind: string; status: string; done: boolean };
const STEPS: Step[] = [
  { n: '01', ask: 'Abrí la boca', kind: 'real', status: 'Aprobado', done: true },
  { n: '02', ask: 'Parpadeá', kind: 'real', status: 'Aprobado', done: true },
  { n: '03', ask: 'Girá la cabeza', kind: 'teatral', status: 'Aprobado', done: true },
  { n: '04', ask: 'Inclinala a un lado', kind: 'real', status: 'En cola', done: false },
  { n: '05', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
  { n: '06', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
  { n: '07', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
  { n: '08', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
  { n: '09', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
  { n: '10', ask: 'Pedido imposible', kind: 'rechazo', status: 'En cola', done: false },
];

const LANES_DIAGRAM = {
  layout: 'lanes',
  alt: 'Cada sesión nueva sortea un plan de 10 pasos: pasos reales, uno o dos teatrales y el resto de rechazo.',
  input: { label: 'Sesión nueva', icon: 'ui:scan-face', sub: 'Cámara', kindCompact: 'pill' },
  core: { label: 'Plan de 10 pasos', icon: 'ui:shuffle' },
  lanes: [
    { label: 'Pasos reales', icon: 'ui:check', sub: 'MediaPipe', kindCompact: 'pill' },
    { label: 'Teatrales', icon: 'ui:drama', sub: 'Siempre pasan', kindCompact: 'pill' },
    { label: 'Rechazo', icon: 'ui:x', sub: 'El resto', kindCompact: 'pill' },
  ],
};

const HUB_DIAGRAM = {
  layout: 'hub',
  alt: 'El backend corre en un contenedor Docker con Caddy y TLS de Let’s Encrypt; la imagen se arma en AWS CodeBuild, se publica en ECR y corrió en EC2.',
  center: { label: 'Backend', icon: 'ui:server' },
  spokes: [
    { label: 'Docker', icon: 'docker' },
    { label: 'Caddy', icon: 'si:caddy' },
    { label: 'Let’s Encrypt', icon: 'logos:letsencrypt' },
    { label: 'CodeBuild', icon: 'logos:aws-codebuild' },
    { label: 'ECR', icon: 'aws' },
    { label: 'EC2', icon: 'logos:aws-ec2' },
  ],
};

// The stack as the landing always listed it, one real icon per tool: `icon` is the icons.mjs id, the file in
// public/assets/icons is that id without its set prefix.
type Tool = { name: string; icon: string; shape?: string };
const STACK: Tool[] = [
  { name: 'Next.js 16', icon: 'nextjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss', shape: 'ic-land' },
  { name: 'Python 3.12', icon: 'python' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'MediaPipe', icon: 'si:mediapipe' },
  { name: 'WebSockets', icon: 'websocket', shape: 'ic-land ic-ink' },
  { name: 'Docker', icon: 'docker', shape: 'ic-land' },
  { name: 'AWS EC2', icon: 'logos:aws-ec2' },
  { name: 'AWS ECR', icon: 'aws', shape: 'ic-land' },
  { name: 'AWS CodeBuild', icon: 'logos:aws-codebuild' },
  { name: 'Caddy', icon: 'si:caddy' },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Saltar al contenido
          </a>
          <Logo />
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item">
              <a className="nav__link" href="#sesion">
                Sesión{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">La sesión</p>
                    <a href="#sesion">
                      Los 10 pasos<span>Reales, teatrales y rechazo</span>
                    </a>
                    <a href="#veredicto">
                      El veredicto<span>Por qué casi nadie pasa</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Por dentro</p>
                    <a href="#funciona">
                      Funciones<span>Gestos, plan, memoria, AWS</span>
                    </a>
                    <a href="#stack">
                      Stack<span>Next.js, FastAPI, MediaPipe</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#funciona">
                Funciones
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#veredicto">
                Veredicto
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#stack">
                Stack
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={REPO}>
              {MAIN_ACTION}
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Verificador de humanidad que casi nunca aprueba</h1>
                <p className="hero__lead">
                  Una instalación satírica para una antihackathon: te pide gestos frente a la cámara, los detecta
                  con MediaPipe y en cada uno de sus 10 pasos exige algo más difícil.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={REPO}>
                    {MAIN_ACTION}
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#sesion">
                    Ver una sesión
                  </a>
                </div>
                <p className="hero__proof">La app no está desplegada: el código completo está en GitHub.</p>
              </div>
              <div
                className="hero__art span-6 start-7"
                role="img"
                aria-label="Pantalla de verificación de HumanDetector en el paso 1 de 10, con la instrucción “Abrí la boca”, la cámara y el log de sospechas; al lado, los tres primeros pasos de la sesión y el tercero rechazado"
              >
                <div className="ly-piece ly-piece--main hd-shot" aria-hidden="true">
                  <img src="verify.png" alt="" width={907} height={917} fetchPriority="high" />
                </div>
                <div className="ly-piece ly-piece--note hd-note" aria-hidden="true" data-ly-steps="700">
                  <div className="hd-note__row">
                    <h5>Sesión en curso</h5>
                    <span className="hd-chip hd-chip--out" data-step="" data-step-at="3">
                      Rechazado
                    </span>
                  </div>
                  <div className="hd-note__line" data-step="">
                    <i>✓</i>
                    <span>
                      <b>Paso 01</b> Abrí la boca
                    </span>
                  </div>
                  <div className="hd-note__line" data-step="">
                    <i>✓</i>
                    <span>
                      <b>Paso 02</b> Parpadeá
                    </span>
                  </div>
                  <div className="hd-note__line" data-step="">
                    <i className="warn">!</i>
                    <span>
                      <b>Paso 03</b> Girá la cabeza
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="sesion" aria-labelledby="sesion-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="sesion-h" className="span-5">
                Una sesión de 10 pasos, en vivo
              </h2>
              <div className="span-6 start-7 stack-4">
                <p>
                  Todo pasa por un WebSocket: el navegador manda frames JPEG y recibe la instrucción, el veredicto,
                  la malla facial y el log de sospechas. Sin REST, sin polling.
                </p>
                <a className="link" href="#funciona">
                  Ver cómo detecta los gestos
                </a>
              </div>
            </div>
            <div
              className="ui app fill"
              role="img"
              aria-label="La sesión en una ventana: los 10 pasos con su estado a la izquierda y, a la derecha, los mensajes del WebSocket hasta el rechazo del paso 4"
              data-ui-pause-host=""
            >
              <div className="app__pane app__pane--list">
                <div className="ui ui-panel ui-win" data-ui="window" data-open="En cola" data-work="Analizando" data-done="Rechazado">
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i></i>
                      <i></i>
                      <i></i>
                    </span>
                    <span className="ui-win__crumb">
                      <FingerprintMark className="ui-brand" />
                      HumanDetector <i>/</i> <b>Sesión</b>
                    </span>
                    <span className="ui-spacer"></span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        <svg className="ui-icon" viewBox="0 0 16 16">
                          <path d="M3 3.5h10M3 8h10M3 12.5h10" />
                        </svg>
                        Pasos<em>10</em>
                      </span>
                      <span className="ui-win__nav">
                        <svg className="ui-icon" viewBox="0 0 16 16">
                          <rect x="2" y="4" width="9" height="8" rx="1.5" />
                          <path d="m11 7 3-2v6l-3-2" />
                        </svg>
                        Cámara
                      </span>
                      <span className="ui-win__nav">
                        <svg className="ui-icon" viewBox="0 0 16 16">
                          <circle cx="8" cy="8" r="5.5" />
                          <path d="M8 2.5v11M2.5 8h11" />
                        </svg>
                        Malla
                      </span>
                      <span className="ui-win__nav">
                        <svg className="ui-icon" viewBox="0 0 16 16">
                          <path d="M4 2.5h5l3 3v8H4z" />
                          <path d="M9 2.5v3h3" />
                        </svg>
                        Log
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>Paso</span>
                        <span>Pedido</span>
                        <span>Estado</span>
                        <span>Tipo</span>
                      </div>
                      <ul className="ui-win__rows">
                        {STEPS.map((s) => (
                          <li className="ui-win__row" data-row="" key={s.n}>
                            <span className="ui-avatar" data-tone={s.done ? '1' : s.kind === 'rechazo' ? '2' : '4'}>
                              {s.n}
                            </span>
                            <span className="ui-win__who">Paso {s.n}</span>
                            <span className="ui-win__sub">{s.ask}</span>
                            <span className={s.done ? 'ui-win__st is-done' : 'ui-win__st'} data-st="">
                              {s.status}
                            </span>
                            <span className="ui-win__age">{s.kind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="app__pane app__pane--open" data-ui-loop="">
                <div className="ui ui-panel ui-term" data-ui="terminal-run">
                  <div className="ui-term__head">
                    <span className="ui-dots" aria-hidden="true">
                      <i></i>
                      <i></i>
                      <i></i>
                    </span>
                    <span className="ui-term__title">Log de sospechas</span>
                    <span className="ui-meta">WebSocket</span>
                    <span className="ui-spacer"></span>
                  </div>
                  <div className="ui-term__screen" data-term-screen="">
                    <div className="ui-term__track" data-term-track="">
                      <div className="ui-term__ln ui-term__cmd">
                        <span className="ui-term__cwd">
                          ~/<span className="ui-term__up">sesion/</span>paso-04
                        </span>
                        <span className="ui-term__sig">›</span>
                        <span className="ui-term__typed" data-term-cmd="">
                          Inclinala a un lado
                        </span>
                      </div>
                      <div className="ui-term__ln ui-term__meter" data-term-out="" data-term-meter="">
                        <span className="ui-term__bar" style={cssVars({ '--p': 1 })}>
                          <i></i>
                        </span>
                        <span className="ui-term__count" data-term-count="">
                          4 de 4 mensajes
                        </span>
                      </div>
                      <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                        <Tick className="ui-term__tick" />
                        <span className="ui-term__path">frame JPEG</span>
                        <span className="ui-term__n">al backend</span>
                      </div>
                      <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                        <Tick className="ui-term__tick" />
                        <span className="ui-term__path">malla facial</span>
                        <span className="ui-term__n">en vivo</span>
                      </div>
                      <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                        <Tick className="ui-term__tick" />
                        <span className="ui-term__path">inclinación medida</span>
                        <span className="ui-term__n">MediaPipe</span>
                      </div>
                      <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                        <Tick className="ui-term__tick" />
                        <span className="ui-term__path">sospecha registrada</span>
                        <span className="ui-term__n">log</span>
                      </div>
                      <div className="ui-term__ln ui-term__gap" data-term-out="" aria-hidden="true"></div>
                      <div className="ui-term__ln ui-term__sum" data-term-out="">
                        <span className="ui-term__key">Paso</span>
                        <span className="ui-term__val">04 de 10</span>
                      </div>
                      <div className="ui-term__ln ui-term__sum" data-term-out="">
                        <span className="ui-term__key">Umbral</span>
                        <span className="ui-term__val">no superado</span>
                      </div>
                      <div className="ui-term__ln ui-term__done" data-term-out="" data-term-done="">
                        <span className="ui-term__ok">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="m4.5 8.3 2.4 2.4 4.6-5" />
                          </svg>
                        </span>
                        <b>Rechazado</b>
                        <span className="ui-term__dim">sin explicación</span>
                      </div>
                      <div className="ui-term__ln ui-term__cmd" data-term-next="">
                        <span className="ui-term__cwd">
                          ~/<span className="ui-term__up">sesion/</span>paso-05
                        </span>
                        <span className="ui-term__sig">›</span>
                        <span className="ui-term__typed"></span>
                        <i className="ui-term__caret" aria-hidden="true"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section g2" id="funciona" aria-labelledby="funciona-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="funciona-h">
                  Cómo funciona HumanDetector
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open m-nolift span-6">
                  <h3>Detecta gestos reales</h3>
                  <p>
                    MediaPipe Face Landmarker lee parpadeo, giro, inclinación y boca en el navegador. Nada está
                    scripteado.
                  </p>
                  <div className="panel">
                    <div className="stage stage--fade-b">
                      <div className="at-rise fit" style={cssVars({ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px', '--ay-sm': '24px' })}>
                        <div className="ui ui-panel ui-checks" data-ui="checklist">
                          <div className="ui-checks__head">
                            <div className="ui-title">Gestos detectados</div>
                            <span className="ui-spacer"></span>
                            <div className="ui-meta" data-checks-count="">
                              2 de 4
                            </div>
                          </div>
                          <div className="ui-checks__bar">
                            <i data-checks-bar="" style={cssVars({ '--k': 0.5 })}></i>
                          </div>
                          <ul className="ui-checks__list">
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <Check />
                              </span>
                              <span className="ui-check__label">Parpadeo</span>
                            </li>
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <Check />
                              </span>
                              <span className="ui-check__label">Apertura de boca</span>
                            </li>
                            <li className="ui-check">
                              <span className="ui-check__box">
                                <Check />
                              </span>
                              <span className="ui-check__label">Giro de cabeza</span>
                            </li>
                            <li className="ui-check">
                              <span className="ui-check__box">
                                <Check />
                              </span>
                              <span className="ui-check__label">Inclinación</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="card card--row card--open m-nolift span-6">
                  <h3>Sortea un plan de 10 pasos</h3>
                  <p>
                    Pasos reales, uno o dos teatrales que siempre pasan y el resto de rechazo.
                  </p>
                  <div className="panel">
                    {/* this row's one loop (the checklist beside it holds still); the hub loops on the next screen */}
                    <div className="dg" data-diagram="">
                      <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LANES_DIAGRAM) }} />
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row card--open m-nolift span-6">
                <h3>No guarda nada de tu cámara</h3>
                <p>
                  El estado vive en memoria, por conexión: cerrás la pestaña y no queda ni un frame ni un log.
                </p>
                <div className="panel">
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit" style={cssVars({ '--fit-max': '380px', '--ax': '32px', '--ay': 'calc(100% - 180px)', '--ay-sm': 'calc(100% - 180px)' })}>
                      <div className="ui ui-notify" data-ui="notify">
                        <ul className="ui-notify__list" data-notify-list="">
                          <li className="ui-note">
                            <span className="ui-note__ico">
                              <Tick className="ui-icon" />
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Conexión cerrada<time>ahora</time>
                              </span>
                              <span className="ui-note__body">Estado de la sesión borrado de memoria</span>
                            </span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-note__ico">
                              <Tick className="ui-icon" />
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">0 frames en disco</span>
                              <span className="ui-note__body">No hay base de datos</span>
                            </span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-note__ico">
                              <Tick className="ui-icon" />
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">Log descartado</span>
                              <span className="ui-note__body">Nada queda guardado</span>
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row card--open m-nolift span-6">
                <h3>Corre en un contenedor en AWS</h3>
                <p>
                  Docker con Caddy, armado en CodeBuild y publicado en ECR. Corrió en EC2 en la antihackathon; hoy
                  está dado de baja.
                </p>
                <div className="panel">
                  <div className="dg" data-diagram="">
                    <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB_DIAGRAM) }} />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="veredicto" aria-labelledby="veredicto-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 split-col">
                <div className="section-head">
                  <h2 id="veredicto-h">Un veredicto de humanidad que casi nunca llega</h2>
                  <p>
                    “Humano confirmado” existe, pero es raro a propósito. Esa es la moraleja: los algoritmos que deciden
                    por vos tampoco te explican por qué.
                  </p>
                </div>
                <div className="stats hd-stats split-col__end" data-moment="counter-rolls">
                  <div className="stat">
                    <p className="t-stat">10</p>
                    <p className="t-small muted">pasos en cada sesión</p>
                  </div>
                  <div className="stat">
                    <p className="t-stat">1/5</p>
                    <p className="t-small muted">el sorteo para aprobar</p>
                  </div>
                  <div className="stat">
                    <p className="t-stat">0</p>
                    <p className="t-small muted">frames guardados</p>
                  </div>
                </div>
              </div>
              <div
                className="frame frame--lit frame--fill span-6 start-7 hd-verdict"
                role="img"
                aria-label="El veredicto de una sesión: el umbral de movimiento facial superado, el sorteo de 1 en 5 perdido y el resultado, humano no confirmado"
              >
                <div className="hd-note hd-note--verdict">
                  <div className="hd-note__row">
                    <h5>Veredicto</h5>
                    <span className="hd-chip hd-chip--out">Humano no confirmado</span>
                  </div>
                  <div className="hd-note__line">
                    <i>✓</i>
                    <span>
                      <b>Umbral de movimiento facial</b> superado
                    </span>
                  </div>
                  <div className="hd-note__line">
                    <i className="warn">!</i>
                    <span>
                      <b>Sorteo de 1 en 5</b> perdido
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stack-h">HumanDetector, hecho con Next.js y Python</h2>
              <p>
                El frontend es un export estático y el backend corre en un contenedor. Un WebSocket los une; el estado
                vive solo mientras dura tu conexión.
              </p>
            </div>
            <div className="ic-grid ic-grid--mosaic hd-tools fill" role="img" aria-label={`El stack de HumanDetector: ${STACK.map((t) => t.name).join(', ')}`}>
              {STACK.map((t) => (
                <div className="ic-cell" key={t.name}>
                  <span className="ic-tile ic-tile--56">
                    <img
                      className={t.shape ? `ic ${t.shape}` : 'ic'}
                      data-icon={t.icon}
                      src={`assets/icons/${t.icon.replace(/^[a-z]+:/, '')}.svg`}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </span>
                  <span className="ic-cell__name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">El código completo está en GitHub</h2>
              <p className="t-small muted">Proyecto de portfolio de Lorenzo Graizzaro.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href={REPO}>
              {MAIN_ACTION}
              <Arrow />
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <Logo />
                <p className="footer__lede">Un verificador de humanidad satírico, hecho para una antihackathon.</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Sesión</h3>
                <ul>
                  <li>
                    <a href="#sesion">Los 10 pasos</a>
                  </li>
                  <li>
                    <a href="#veredicto">El veredicto</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Por dentro</h3>
                <ul>
                  <li>
                    <a href="#funciona">Funciones</a>
                  </li>
                  <li>
                    <a href="#stack">Stack</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Contacto</h3>
                <ul>
                  <li>
                    <a href="mailto:lorenzograizzaro55@gmail.com">Escribime por mail</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>© 2026 Lorenzo Graizzaro</span>
              <div className="socials"></div>
              <span>Los nombres y logos de productos son marcas de sus dueños.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* the phone's action bar: system.js shows it once the hero's button has scrolled away, and the nav's
          button moves into the sheet, so a phone's bar holds only the logo and the menu */}
      <nav className="actionbar" aria-label="Acciones rápidas">
        <a className="btn btn--primary" href={REPO}>
          {MAIN_ACTION}
        </a>
      </nav>
    </>
  );
}
