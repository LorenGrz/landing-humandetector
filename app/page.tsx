import Logo from '../components/Logo';

/*
  type: software (site-kind software, page type software)
  deal: hero collage, nav nav-mega (one small menu, plain columns), close close-type, footer footer-dark,
        rhythm space, buttons solid, mark: the client's fingerprint logo (dealt "stack", replaced),
        ground sage (lit ground of the hero frame), palette: the brand's own colours (start.mjs brand),
        type urbanist (Urbanist + DM Mono), radius soft, effect none
  moments: counter-rolls (the figures row of #veredicto)
  sections: hero, #funciona (features, one row of two diagrams), #veredicto (statement),
            #stack (integrations grid), footer.closing
*/

const REPO = 'https://github.com/LorenGrz/HumanDetector';
const MAIN_ACTION = 'Ver el código';

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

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
  alt: 'El backend se empaqueta en un contenedor Docker con Caddy y TLS de Let’s Encrypt; la imagen se arma en AWS CodeBuild, se publica en ECR y corre en EC2.',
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
              <a className="nav__link" href="#funciona">
                Sesión{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">La sesión</p>
                    <a href="#funciona">
                      Los 10 pasos<span>Reales, teatrales y rechazo</span>
                    </a>
                    <a href="#veredicto">
                      El veredicto<span>Por qué casi nadie pasa</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Por dentro</p>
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
                  <a className="btn btn--secondary" href="#funciona">
                    Cómo funciona
                  </a>
                </div>
                <p className="hero__proof">La app no está desplegada: el código completo está en GitHub.</p>
              </div>
              <div
                className="hero__art span-6 start-7"
                role="img"
                aria-label="Pantalla de verificación de HumanDetector en el paso 1 de 10, con la instrucción “Abrí la boca” y el recuadro de la cámara"
              >
                <div className="ly-piece ly-piece--main hd-shot" aria-hidden="true">
                  <img src="verify.png" alt="" width={907} height={917} fetchPriority="high" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="funciona" aria-labelledby="funciona-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="funciona-h">Cómo funciona HumanDetector</h2>
            </div>
            <div className="grid">
              <article className="card card--row card--open m-nolift span-6">
                <h3>Sortea un plan de 10 pasos</h3>
                <p>
                  Tres gestos reales que MediaPipe mide en el backend, uno o dos teatrales que siempre pasan y el resto
                  contrarreloj, cada vez con menos tiempo.
                </p>
                <div className="panel">
                  {/* this row's one loop; the hub beside it holds still */}
                  <div className="dg" data-diagram="">
                    <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LANES_DIAGRAM) }} />
                  </div>
                </div>
              </article>
              <article className="card card--row card--open m-nolift span-6">
                <h3>Se despliega como contenedor en AWS</h3>
                <p>Docker con Caddy, armado en CodeBuild y publicado en ECR para correr en EC2.</p>
                <div className="panel">
                  <div className="dg" data-diagram="" data-dg-still="">
                    <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB_DIAGRAM) }} />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="veredicto" aria-labelledby="veredicto-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 section-head">
                <h2 id="veredicto-h">Un veredicto de humanidad que casi nunca llega</h2>
                <p>
                  “Humano confirmado” existe, pero es raro a propósito. Esa es la moraleja: los algoritmos que deciden
                  por vos tampoco te explican por qué.
                </p>
              </div>
              <div className="span-6 start-7 stats hd-stats" data-moment="counter-rolls">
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
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stack-h">HumanDetector, hecho con Next.js y Python</h2>
              <p>
                El frontend es un export estático y el backend corre en un contenedor. Por un WebSocket el navegador
                manda frames JPEG y recibe la instrucción, el veredicto, la malla facial y el log de sospechas; el
                estado vive solo mientras dura tu conexión.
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
                    <a href="#funciona">Los 10 pasos</a>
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
