import type { MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AudienceClusterCanvas from './components/AudienceClusterCanvas';
import {
  FocusWaveform,
  NetDubSignalCanvas,
  SignalLabOrbitCanvas,
} from './components/AnimatedWaves';

// Update with your LinkedIn profile URL when ready
const LINKEDIN_URL = '#';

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

const NETDUB_STACK = [
  'Cloudflare Pages',
  'Pages Functions',
  'Streaming Availability API',
  'TMDB',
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

  const isExternalLinkedIn = LINKEDIN_URL !== '#';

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
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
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
            className="flex items-center gap-6 sm:gap-8 text-sm font-medium text-slate-400"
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
              target={isExternalLinkedIn ? '_blank' : undefined}
              rel={isExternalLinkedIn ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
            >
              <span>LinkedIn</span>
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
            {/* Card 1 — NetDub (Live) */}
            <motion.article
              {...revealProps(0.1)}
              className="group lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#131720]/90 border border-[#1e293b] hover:border-slate-600/90 backdrop-blur-sm transition-colors duration-200 overflow-hidden"
            >
              <div>
                <div className="relative">
                  <NetDubSignalCanvas />
                  <div className="absolute top-4 left-6 flex items-center gap-2.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 backdrop-blur-sm">
                      LIVE MVP
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white">
                      Net<span className="text-[#e50914]">Dub</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-500">/netdub/</span>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
                    A Netflix catalog inspector that normalizes inconsistent API language fields and
                    enriches metadata via TMDB to filter by original production language, dubs, and
                    subtitles/CC.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
                    {NETDUB_STACK.map((tech) => (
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
                  href="/netdub/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#e50914] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
                >
                  <span>Launch App</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#e50914] transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span className="text-xs text-slate-500">Live on ptrnlabs.com</span>
              </div>
            </motion.article>

            {/* Card 2 — Experiment #02 (In Progress) */}
            <motion.article
              {...revealProps(0.16)}
              className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#131720]/45 border border-dashed border-[#1e293b] hover:border-slate-600/80 backdrop-blur-sm transition-colors duration-200 overflow-hidden"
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
                    <span className="font-mono text-xs tabular-nums text-slate-500">#02</span>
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
                  target={isExternalLinkedIn ? '_blank' : undefined}
                  rel={isExternalLinkedIn ? 'noopener noreferrer' : undefined}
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
      </main>

      {/* Compact Footer */}
      <footer className="relative z-10 border-t border-[#1e293b]/80 bg-[#0b0d12]/80">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>© 2026 ptrnlabs.com — Pattern recognition, data, and AI product experiments.</p>
          <div className="flex items-center gap-5">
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
              target={isExternalLinkedIn ? '_blank' : undefined}
              rel={isExternalLinkedIn ? 'noopener noreferrer' : undefined}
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
