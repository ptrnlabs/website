import { useRef, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import AudienceClusterCanvas from './components/AudienceClusterCanvas';
import {
  FocusWaveform,
  NetDubSignalCanvas,
  SignalLabOrbitCanvas,
} from './components/AnimatedWaves';

const LINKEDIN_URL = 'https://www.linkedin.com/in/christopherkeune/';
const CONTACT_EMAIL = 'ptrnlabs@gmail.com';

const FOCUS_AREAS = [
  {
    id: 'pattern-recognition',
    variant: 'crimson' as const,
    title: 'Audience Pattern Recognition',
    description:
      'Uncovering intent, behavior, and cohort signals across fragmented user journeys.',
    accentHover: 'hover:border-rose-500/35',
  },
  {
    id: 'signal-measurement',
    variant: 'indigo' as const,
    title: 'Signal & Measurement Architecture',
    description:
      'Clean attribution, conversion tracking, and automated data pipelines built for real-world edge cases.',
    accentHover: 'hover:border-indigo-500/35',
  },
  {
    id: 'ai-mvps',
    variant: 'emerald' as const,
    title: 'AI-Accelerated MVPs',
    description:
      'Pairing tight product scoping with AI workflows to go from hypothesis to live deployment in days.',
    accentHover: 'hover:border-emerald-500/35',
  },
] as const;

const STREAMING_STACK = [
  'Cloudflare Pages',
  'Pages Functions',
  'Streaming Availability API',
  'TMDB',
] as const;

function FlixRArtwork() {
  return (
    <div
      className="flex h-[148px] items-center justify-center overflow-hidden border-b border-[#1e293b]/80 bg-[#0b0d12]/90"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 148" className="h-full w-full" fill="none">
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            .flixr-wing {
              transform-origin: 180px 128px;
              animation: flixr-fan 5.6s ease-in-out infinite;
            }
            .flixr-left { --turn: -1; }
            .flixr-right { --turn: 1; }
            .flixr-front { animation: flixr-lift 5.6s ease-in-out infinite; }
            .flixr-play {
              transform-origin: 180px 75px;
              animation: flixr-pulse 5.6s ease-in-out infinite;
            }
            .flixr-halo { animation: flixr-glow-pulse 5.6s ease-in-out infinite; }
          }
          @keyframes flixr-fan {
            0%, 70%, 100% { transform: rotate(calc(var(--turn) * 18deg)); }
            16% { transform: rotate(calc(var(--turn) * 12deg)); }
            40% { transform: translateY(-9px) rotate(calc(var(--turn) * 23deg)); }
          }
          @keyframes flixr-lift {
            0%, 70%, 100% { transform: translateY(0); }
            16% { transform: translateY(2px); }
            40% { transform: translateY(-6px); }
          }
          @keyframes flixr-pulse {
            0%, 28%, 62%, 100% { transform: scale(1); }
            43% { transform: scale(1.16); }
          }
          @keyframes flixr-glow-pulse {
            0%, 70%, 100% { opacity: .8; }
            16% { opacity: .55; }
            40% { opacity: 1; }
          }
        `}</style>
        <defs>
          <radialGradient id="flixr-glow">
            <stop stopColor="#34d399" stopOpacity=".24" />
            <stop offset="1" stopColor="#34d399" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flixr-glass" x2="1" y2="1">
            <stop stopColor="#225954" />
            <stop offset="1" stopColor="#0b1825" />
          </linearGradient>
        </defs>
        <ellipse className="flixr-halo" cx="180" cy="82" rx="176" ry="90" fill="url(#flixr-glow)" />
        <g className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
          <g className="flixr-wing flixr-left" transform="rotate(-18 180 128)">
            <rect x="109" y="43" width="66" height="84" rx="10" fill="#202136" stroke="#a78bfa" />
            <path d="M119 103l17-23 13 12 16-21" stroke="#a78bfa" strokeWidth="2" />
          </g>
          <g className="flixr-wing flixr-right" transform="rotate(18 180 128)">
            <rect x="185" y="43" width="66" height="84" rx="10" fill="#13293c" stroke="#60a5fa" />
            <circle cx="232" cy="68" r="8" fill="#60a5fa" />
            <path d="M199 105l20-20 21 18" stroke="#60a5fa" strokeWidth="2" />
          </g>
          <g className="flixr-front">
            <rect x="142" y="26" width="76" height="100" rx="12" fill="url(#flixr-glass)" stroke="#68f2cb" strokeWidth="1.5" />
            <path className="flixr-play" d="M173 61l22 14-22 14z" fill="#68f2cb" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FndrArtwork() {
  return (
    <div aria-hidden="true" className="h-[148px] overflow-hidden border-b border-[#1e293b]/80 bg-[#0b0d12]/90">
      <svg viewBox="0 0 360 148" className="h-full w-full" fill="none">
        <defs>
          <radialGradient id="fndr-glow">
            <stop stopColor="#d4fc42" stopOpacity=".18" />
            <stop offset="1" stopColor="#d4fc42" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="180" cy="76" rx="165" ry="95" fill="url(#fndr-glow)" />
        <g transform="translate(180 76)" stroke="#d4fc42">
          <g className="motion-safe:animate-[spin_60s_linear_infinite]">
            {Array.from({ length: 36 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 10})`}>
                <path d="M0 -44L5 -56L7.64 -43.33L0 -44L-5 -56H5" opacity=".6" strokeWidth=".65" />
                <circle cy="-44" r={i % 6 ? 1 : 2.5} fill="#d4fc42" />
                <path d="M0 -61v4" />
              </g>
            ))}
          </g>
          <text textAnchor="middle" y="5" stroke="none" fill="white" fontSize="24" fontWeight="bold">91%</text>
          <text textAnchor="middle" y="19" stroke="none" fill="#d4fc42" fontSize="8" letterSpacing="1">PTRN MATCH</text>
        </g>
      </svg>
    </div>
  );
}

const LIVE_APPS = [
  {
    name: 'NetDub',
    wordmark: <>Net<span className="text-[#e50914]">Dub</span></>,
    path: '/netdub/',
    Artwork: NetDubSignalCanvas,
    description:
      'A Netflix catalog inspector that normalizes inconsistent API language fields and enriches metadata via TMDB to filter by original production language, dubs, and subtitles/CC.',
    hover: 'hover:text-[#e50914]',
    accent: 'text-[#e50914]',
  },
  {
    name: 'FlixR',
    wordmark: <>Flix<span className="text-[#68f2cb]">R</span></>,
    path: '/flixr/',
    Artwork: FlixRArtwork,
    description:
      'What should you watch on Netflix tonight? Choose movies or series, then swipe through seven titles. FlixR uses your likes to suggest ten picks to explore.',
    hover: 'hover:text-[#68f2cb]',
    accent: 'text-[#68f2cb]',
  },
  {
    name: 'PTRN FNDR',
    wordmark: <>PTRN <span className="text-[#d4fc42]">FNDR</span></>,
    path: '/fndr/',
    Artwork: FndrArtwork,
    description:
      'Which stories share a brand’s values? Compare brands with films and series, explore unexpected matches, and save your picks to a creative brief.',
    hover: 'hover:text-[#d4fc42]',
    accent: 'text-[#d4fc42]',
    demo: true,
    stack: ['HTML', 'CSS', 'JavaScript', 'SVG'],
  },
] as const;

function SignalNodeMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4.5 16L9.5 10.5L13.5 13L17.5 6"
        stroke="#64748b"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4.5" cy="16" r="2.1" fill="#94a3b8" />
      <circle cx="9.5" cy="10.5" r="2.2" fill="#ffffff" />
      <circle cx="13.5" cy="13" r="2.1" fill="#818cf8" />
      <circle cx="17.5" cy="6" r="2.3" fill="#e50914" />
    </svg>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const handleSmoothScroll = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const element = document.getElementById(targetId);
    if (!element) return;
    event.preventDefault();
    element.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const contact = useRef<HTMLDialogElement>(null);

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0d12] text-slate-100 relative overflow-x-clip">
      {/* Organic breathing atmospheric light blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="ambient-bloom absolute -top-28 left-[32%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.13)_0%,rgba(229,9,20,0.03)_42%,transparent_70%)] blur-2xl" />
        <div className="ambient-bloom-delayed absolute top-24 right-[4%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,rgba(99,102,241,0.05)_48%,transparent_72%)] blur-2xl" />
        <div className="ambient-bloom absolute top-[46%] left-[44%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.1)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Minimal Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#0b0d12]/80 backdrop-blur-xl border-b border-[#1e293b]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
          <a
            href="#top"
            onClick={(e) => handleSmoothScroll(e, 'top')}
            className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d12] rounded-md"
          >
            <SignalNodeMark />
            <span>PTRN Labs</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-3 sm:gap-8 text-xs sm:text-sm font-medium text-slate-400"
          >
            <a
              href="#focus"
              onClick={(e) => handleSmoothScroll(e, 'focus')}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
            >
              Focus
            </a>
            <a
              href="#experiments"
              onClick={(e) => handleSmoothScroll(e, 'experiments')}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
            >
              Experiments
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
            >
              <span className="hidden min-[390px]:inline">LinkedIn</span>
              <span className="min-[390px]:hidden font-bold">in</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1 relative z-10">
        {/* Lively Asymmetric Hero with Interactive Kinetic Audience Constellation */}
        <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & CTAs */}
            <motion.div {...revealProps(0)} className="lg:col-span-6 xl:col-span-6">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide text-slate-300 bg-[#131720]/90 border border-[#1e293b] mb-6">
                Data • AdTech • AI Product Lab
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.06] [text-wrap:balance]">
                Decoding patterns.
                <br />
                Shipping fast.
              </h1>

              <p className="mt-5 text-lg sm:text-xl font-medium text-slate-200 tracking-tight leading-snug [text-wrap:balance]">
                PTRN Labs is an independent sandbox exploring audience pattern recognition, signal
                measurement, and AI-built software.
              </p>

              <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-xl">
                Bridging enterprise adtech/data engineering with rapid AI development—turning messy
                signals and everyday friction into clean, live tools.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#experiments"
                  onClick={(e) => handleSmoothScroll(e, 'experiments')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold bg-white text-[#0b0d12] hover:bg-slate-200 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d12]"
                >
                  Explore Experiments
                </a>

                <a
                  href="/netdub/"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#131720]/90 text-white border border-[#1e293b] hover:bg-[#191f2c] hover:border-slate-600 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d12]"
                >
                  <span>Launch NetDub</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#e50914] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Kinetic Constellation */}
            <motion.div {...revealProps(0.1)} className="lg:col-span-6 xl:col-span-6">
              <AudienceClusterCanvas />
            </motion.div>
          </div>
        </section>

        {/* Focus Areas (#focus) — 3 Animated Waveform Cards in a Single Row */}
        <section
          id="focus"
          aria-labelledby="focus-heading"
          className="max-w-6xl mx-auto px-6 py-12 sm:py-16 scroll-mt-16"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <h2
              id="focus-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Focus Areas
            </h2>
            <p className="text-sm text-slate-400">
              Where signal engineering meets rapid product shipping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.article
                key={area.id}
                {...revealProps(0.06 * (idx + 1))}
                className={`flex flex-col justify-between rounded-2xl bg-[#131720]/85 border border-[#1e293b] ${area.accentHover} backdrop-blur-sm transition-colors duration-200 overflow-hidden`}
              >
                <div className="px-6 pt-6 pb-2">
                  <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight leading-snug">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="px-4 pb-4 pt-3">
                  <FocusWaveform variant={area.variant} />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Live Experiments Grid (#experiments) */}
        <section
          id="experiments"
          aria-labelledby="experiments-heading"
          className="max-w-6xl mx-auto px-6 pt-10 pb-20 sm:pt-14 sm:pb-24 scroll-mt-16"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <h2
              id="experiments-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Live Experiments
            </h2>
            <p className="text-sm text-slate-400">
              Working web utilities built in the open.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {LIVE_APPS.map((app, index) => (
              <motion.article
                key={app.path}
                {...revealProps(0.1 + index * 0.06)}
                className="group lg:col-span-4 flex flex-col justify-between rounded-2xl bg-[#131720]/90 border border-[#1e293b] hover:border-slate-600/90 backdrop-blur-sm transition-colors duration-200 overflow-hidden"
              >
                <div>
                  <div className="relative">
                    <app.Artwork />
                    <div className="absolute top-4 left-6 flex items-center gap-2.5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 backdrop-blur-sm">
                        {'demo' in app ? 'Live demo' : 'Live MVP'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white">
                        {app.wordmark}
                      </h3>
                      <span className="font-mono text-xs text-slate-500">{app.path}</span>
                    </div>

                    <p className="mt-3 text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
                      {app.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
                      {('stack' in app ? app.stack : STREAMING_STACK).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-[#0b0d12]/90 border border-[#1e293b]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-5 sm:px-8 border-t border-[#1e293b]/80 flex items-center justify-between gap-4 bg-[#10141d]/70">
                  <a
                    href={app.path}
                    aria-label={`Launch App: ${app.name}`}
                    className={`inline-flex items-center gap-2 text-sm font-semibold text-white ${app.hover} transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded`}
                  >
                    <span>{'demo' in app ? 'Launch Demo' : 'Launch App'}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${app.accent} transition-transform duration-150 group-hover:translate-x-0.5`}
                      aria-hidden="true"
                    />
                  </a>
                  <span className="text-xs text-slate-500">Live on ptrnlabs.com</span>
                </div>
              </motion.article>
            ))}

            {/* Card 3 — Experiment #03 (In Progress) */}
            <motion.article
              {...revealProps(0.22)}
              className="lg:col-span-12 flex flex-col justify-between rounded-2xl bg-[#131720]/45 border border-dashed border-[#1e293b] hover:border-slate-600/80 backdrop-blur-sm transition-colors duration-200 overflow-hidden"
            >
              <div>
                <div className="relative">
                  <SignalLabOrbitCanvas />
                  <div className="absolute top-4 left-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-amber-300/90 bg-amber-500/10 border border-amber-500/25 backdrop-blur-sm">
                      IN PROGRESS
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-bold tracking-tight text-slate-100">
                      Audience / Signal Lab
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-slate-500">#03</span>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-400 leading-relaxed">
                    Next up: lightweight prototypes around audience clustering, tag auditing, and
                    measurement workflows. Follow along on LinkedIn for build notes.
                  </p>
                </div>
              </div>

              <div className="px-6 py-5 sm:px-8 border-t border-dashed border-[#1e293b]/80 flex items-center justify-between gap-4">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
                >
                  <span>Follow on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                </a>
                <span className="text-xs text-slate-500">Prototyping</span>
              </div>
            </motion.article>
          </div>
        </section>
        <section aria-labelledby="founder-heading" className="max-w-6xl mx-auto px-6 pb-16 sm:pb-20">
          <div className="border-t border-slate-800 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="founder-heading" className="text-sm font-semibold tracking-wide text-emerald-300">
                A note from the founder
              </h2>
              <p className="mt-4 text-lg sm:text-xl leading-relaxed text-slate-200">
                I started PTRN Labs to explore questions that stick with me. What makes two very
                different shows appeal to the same person? Why does a brand feel at home in one
                story and out of place in another? I build small tools here so you can explore
                those questions with me.
              </p>
              <p className="mt-5 font-semibold text-white">Christopher Keune</p>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => contact.current?.showModal()}
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-200"
            >
              Reach Out <Mail size={17} aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      <dialog
        ref={contact}
        aria-labelledby="contact-heading"
        onClick={event => { if (event.target === event.currentTarget) contact.current?.close(); }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-700 bg-[#131720] p-0 text-white shadow-xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 id="contact-heading" className="text-2xl font-bold">Reach Out</h2>
            <button type="button" aria-label="Close" className="p-2 text-slate-300 hover:text-white" onClick={() => contact.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="my-5 text-slate-300">Have a question about an experiment or an idea for one? I’d love to hear from you.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 font-semibold text-emerald-300 hover:underline">
            <Mail size={18} aria-hidden="true" /> {CONTACT_EMAIL}
          </a>
        </div>
      </dialog>

      {/* Compact Footer */}
      <footer className="relative z-10 border-t border-[#1e293b]/80 bg-[#0b0d12]/80">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>© 2026 ptrnlabs.com — Pattern recognition, data, and AI product experiments.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/netdub/"
              className="hover:text-slate-300 transition-colors duration-150 whitespace-nowrap"
            >
              NetDub
            </a>
            <a
              href="#focus"
              onClick={(e) => handleSmoothScroll(e, 'focus')}
              className="hover:text-slate-300 transition-colors duration-150 whitespace-nowrap"
            >
              Focus
            </a>
            <a
              href="#experiments"
              onClick={(e) => handleSmoothScroll(e, 'experiments')}
              className="hover:text-slate-300 transition-colors duration-150 whitespace-nowrap"
            >
              Experiments
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors duration-150 whitespace-nowrap"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
