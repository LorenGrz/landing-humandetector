import type { CSSProperties } from 'react';
import { FingerprintMark } from '@/components/Logo';
import { Shot } from '@/components/Shot';
import { PORTFOLIO_URL, REPO_URL } from '@/lib/base';

// Every line is backed by the app (LorenGrz/HumanDetector): the welcome, verifier and reveal
// screens in frontend/components, and the script of each session in backend/challenge.py.
const STEPS = [
  {
    title: 'Aceptá la cámara',
    body: 'La pantalla pregunta «¿Sos humano?» y suena música de ascensor hasta que empezás la verificación.',
  },
  {
    title: 'Seguí las consignas',
    body: 'Los primeros gestos, como parpadear o abrir la boca, se miden de verdad. Después aparece un reloj y las consignas se encadenan.',
  },
  {
    title: 'Recibí el veredicto',
    body: 'Casi siempre es una acusación y la moraleja: el acceso queda restringido, pendiente de una revisión que nunca va a llegar.',
  },
];

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Mide gestos reales con MediaPipe',
    body: 'Sortea 3 de 7 tipos de gesto, como girar la cabeza o acercarse a la cámara, y los aprueba solo si los hacés.',
  },
  {
    title: 'Achica el reloj en cada paso',
    body: 'Arranca con 9 segundos y pierde uno por paso, hasta quedar en 4.',
  },
  {
    title: 'Anota sus sospechas en vivo',
    body: 'Más o menos cada dos segundos comenta el gesto en curso: «Esa sonrisa se ve calculada».',
  },
  {
    title: 'Cierra con una de 15 acusaciones',
    body: 'De «Posible reptiliano» a «Sospechoso de no devolver el táper», cada una con su explicación.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function CodeButton() {
  return (
    <a href={REPO_URL} className="btn btn--primary">
      Ver el código
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 text-xl font-semibold">
            <FingerprintMark className="h-8 w-8 text-accent" />
            <span className="hidden sm:inline">HumanDetector</span>
          </span>
          <CodeButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the app itself. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <p className="font-mono text-xs tracking-widest text-accent">HUMAN PROTOCOL</p>
              <h1 id="hero-h" className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight">
                Verificador de humanidad <span className="text-accent">que casi nunca aprueba</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-foreground/80">
                Una instalación satírica para una antihackathon: te pide gestos frente a la cámara, los mide con
                MediaPipe y en cada paso te exige algo más difícil.
              </p>
              <CodeButton />
              <p className="text-sm text-muted">
                Son 10 pasos. Para salir humano hay que moverse a tiempo y ganar un sorteo de 1 en 5.
              </p>
            </div>
            <Shot
              file="verify.png"
              alt="Pantalla de HumanDetector en el paso 1 de 10: la consigna «Abrí la boca», el recuadro de la cámara, «Escaneando...» y abajo la sospecha «¿Eso fue un bostezo real o simulado?»."
              width={907}
              height={917}
              className="w-full sm:mx-auto sm:max-w-[520px]"
              priority
            />
          </div>
        </section>

        {/* What the visitor lives in front of the camera */}
        <section id="como-funciona" className="section bg-surface" style={screens(1)}>
          <div className="wrap">
            <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight">
              Una verificación en 3 pasos
            </h2>
            <p className="mt-4 max-w-xl text-lg text-foreground/80">
              Corre en una laptop con cámara: te parás enfrente y el sistema hace el resto.
            </p>
            <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
              {STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                  <h3 className="contents">
                    <span className="row-span-2 font-mono text-3xl font-bold leading-none text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-lg font-semibold">{step.title}</span>
                  </h3>
                  <p className="col-start-2 mt-1 text-foreground/80">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="funciones" className="section" style={screens(1)}>
          <div className="wrap">
            <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight">
              Lo que trae HumanDetector
            </h2>
            <p className="mt-4 max-w-xl text-lg text-foreground/80">
              Cada sesión sortea su propio guion, así que dos personas no hacen la misma secuencia.
            </p>
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {FEATURES.map((f) => (
                <li key={f.title} className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
                  <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                  <p className="mt-1.5 text-foreground/80">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section bg-surface" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="close-h" className="max-w-3xl text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight">
                El código completo está en GitHub
              </h2>
              <p className="mt-4 max-w-xl text-lg text-foreground/80">
                Backend en Python con FastAPI y MediaPipe, frontend en Next.js. Se levanta en una laptop con cámara.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <CodeButton />
              </div>
            </div>
            <span className="hidden rounded-[3.25rem] border border-line bg-background p-12 lg:block">
              <FingerprintMark className="h-36 w-36 text-accent" />
            </span>
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-line pt-8 text-sm text-foreground/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
