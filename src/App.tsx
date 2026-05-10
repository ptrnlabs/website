import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  CircleDot,
  FlaskConical,
  Focus,
  Menu,
  RotateCcw,
  Sparkle,
  Sun,
  Target,
  Waves,
  X,
} from 'lucide-react';
import facebookHero from './assets/facebookhomepage_reclaim.png';
import bottleSideBySide from './assets/BottleSideBySide.png';
import reclaimFront from './assets/reclaim_front-removebg.png';

if (window.location.pathname === '/') {
  window.location.replace(`/reclaim/${window.location.search}${window.location.hash}`);
}

const fadeUp = {
  initial: { opacity: 1, y: 0 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

const navItems = [
  { label: 'Product', href: '#product' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Science', href: '#science' },
  { label: 'About', href: '#problem' },
];

const problemCards = [
  {
    icon: Waves,
    title: 'Constant stimulation',
    text: 'Your attention is under attack 24/7.',
  },
  {
    icon: RotateCcw,
    title: 'Automatic loops',
    text: 'Habits run on autopilot. Not by choice.',
  },
  {
    icon: Sun,
    title: 'Eroded self-control',
    text: 'Over time, willpower runs out.',
  },
];

const insightCards = [
  { icon: Target, title: 'Triggers', text: 'External cues that spark behavior.' },
  { icon: ArrowRight, title: 'Responses', text: 'The behavior you automatically take.' },
  { icon: Sparkle, title: 'Reinforcement', text: 'The reward that locks it in.' },
];

const ingredients = [
  {
    icon: Brain,
    title: 'NAC',
    text: 'Supports impulse regulation*',
    detailTitle: 'N-Acetyl-L-Cysteine (NAC)',
    detail:
      "NAC is a powerful amino acid derivative that helps support the brain's natural balance and resilience. It plays a key role in regulating glutamate, a neurotransmitter involved in impulse control and decision-making. By supporting this system, NAC may help reduce compulsive behaviors and cravings, making it easier to pause, reset, and choose a better response.",
  },
  {
    icon: Waves,
    title: 'Glycine',
    text: 'Promotes calm focus*',
    detailTitle: 'Glycine',
    detail:
      'Glycine is a calming amino acid that supports relaxation and mental clarity. It helps regulate the nervous system, promoting a more balanced state of mind during moments of stress or temptation. By reducing overstimulation and supporting cognitive function, glycine helps create the space needed to think clearly and respond intentionally rather than react automatically.',
  },
  {
    icon: Sun,
    title: 'Vitamin C',
    text: 'Supports recovery*',
    detailTitle: 'Vitamin C',
    detail:
      'Vitamin C is an essential nutrient that supports overall brain and body function. It plays a role in neurotransmitter production and helps protect against oxidative stress, which can impact mood and decision-making. By supporting recovery and mental resilience, Vitamin C helps keep your system functioning at its best, especially during periods of stress or habit change.',
  },
];

function Logo() {
  return (
    <a className="logo" href="/reclaim/" aria-label="PTRN Labs Reclaim">
      PTRN LABS
    </a>
  );
}

function Header({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <header className="site-header">
      <div className="section-inner header-inner">
        <Logo />
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button className="button button-dark header-cta" type="button" onClick={onJoinClick}>
          Join Early Access
        </button>
        <button className="menu-button" type="button" aria-label="Open menu">
          <Menu />
        </button>
      </div>
    </header>
  );
}

function StatStrip() {
  return (
    <div className="stat-strip" aria-label="Product stats">
      <div>
        <CircleDot />
        <strong>90</strong>
        <span>Capsules</span>
      </div>
      <div>
        <FlaskConical />
        <strong>Dietary</strong>
        <span>Supplement</span>
      </div>
      <div>
        <Focus />
        <strong>Third Party</strong>
        <span>Tested</span>
      </div>
    </div>
  );
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

function WaitlistForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company,
          source: 'reclaim-landing-page',
          path: window.location.pathname,
        }),
      });

      const isJsonResponse = response.headers.get('content-type')?.includes('application/json');
      const result = isJsonResponse ? ((await response.json()) as { message?: string }) : {};

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }

      if (!isJsonResponse) {
        throw new Error('Email capture is not available in this local preview.');
      }

      setName('');
      setEmail('');
      setCompany('');
      setStatus('success');
      setMessage(result.message || "You're on the list. Watch your inbox for launch updates.");
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="waitlist-name">
        Name
      </label>
      <input
        id="waitlist-name"
        type="text"
        value={name}
        autoComplete="name"
        placeholder="Your name"
        required
        disabled={status === 'submitting'}
        onChange={(event) => setName(event.target.value)}
      />
      <label className="visually-hidden" htmlFor="waitlist-email">
        Email address
      </label>
      <input
        id="waitlist-email"
        type="email"
        value={email}
        autoComplete="email"
        placeholder="Enter your email address"
        required
        disabled={status === 'submitting'}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label className="honeypot-field" htmlFor="waitlist-company">
        Company
        <input
          id="waitlist-company"
          type="text"
          value={company}
          tabIndex={-1}
          autoComplete="off"
          onChange={(event) => setCompany(event.target.value)}
        />
      </label>
      <button className="button button-dark" type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Joining...' : 'Join Early Access'}
      </button>
      {message && (
        <p className={`form-message form-message-${status}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function Hero({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <section className="hero-image-section" id="top" aria-label="PTRN Labs Reclaim hero">
      <img src={facebookHero} alt="PTRN Labs Reclaim bottle with headline and trust benefits" />
      <a className="hero-hotspot hero-hotspot-logo" href="#top" aria-label="PTRN Labs home" />
      <button
        className="hero-hotspot hero-hotspot-headline"
        type="button"
        onClick={onJoinClick}
        aria-label="Join early access for Reclaim"
      />
      <a
        className="hero-hotspot hero-hotspot-science"
        href="#science"
        aria-label="Learn about science-backed ingredients"
      />
      <a
        className="hero-hotspot hero-hotspot-clean"
        href="#product"
        aria-label="Learn about the clean formulation"
      />
      <a
        className="hero-hotspot hero-hotspot-daily"
        href="#how-it-works"
        aria-label="Learn how Reclaim is designed for daily use"
      />
      <a
        className="hero-hotspot hero-hotspot-bottle"
        href="#product"
        aria-label="View Reclaim product details"
      />
    </section>
  );
}

function Problem() {
  return (
    <section className="problem dark-section" id="problem">
      <div className="section-inner">
        <motion.div className="section-heading dark-heading" {...fadeUp}>
          <SectionLabel>The Problem</SectionLabel>
          <h2>You don't have a discipline problem.</h2>
          <p>
            Modern life is engineered to break your self-control. Endless scrolling. Instant
            gratification. Constant stimulation. Over time, these patterns become automatic.
          </p>
        </motion.div>
        <div className="problem-grid">
          {problemCards.map(({ icon: Icon, title, text }) => (
            <motion.article className="dark-card" key={title} {...fadeUp}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section className="insight light-section" id="science">
      <div className="section-inner">
        <motion.div className="section-heading" {...fadeUp}>
          <SectionLabel>The Insight</SectionLabel>
          <h2>Behavior is a system.</h2>
          <p>
            Every habit is driven by triggers, responses, and reinforcement. If you don't change
            the system, you stay stuck in the loop.
          </p>
        </motion.div>
        <div className="card-grid">
          {insightCards.map(({ icon: Icon, title, text }) => (
            <motion.article className="light-card" key={title} {...fadeUp}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Product() {
  return (
    <section className="product" id="product">
      <div className="section-inner product-grid">
        <motion.div className="product-copy" {...fadeUp}>
          <SectionLabel>The Product</SectionLabel>
          <h2>Meet Reclaim</h2>
          <p>
            Reclaim is designed to support impulse control and help create space between urge and
            action.
          </p>
          <ul className="ingredient-list">
            {ingredients.map(({ icon: Icon, title, text, detailTitle, detail }) => (
              <li key={title} tabIndex={0}>
                <span>
                  <Icon />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
                <aside className="ingredient-overlay" aria-label={`${detailTitle} details`}>
                  <h3>{detailTitle}</h3>
                  <p>{detail}</p>
                </aside>
              </li>
            ))}
          </ul>
          <StatStrip />
        </motion.div>
        <motion.div className="product-media" {...fadeUp} transition={{ duration: 0.65, delay: 0.08 }}>
          <img src={reclaimFront} alt="Reclaim supplement bottle front" />
          <span className="stone-base" />
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ['1', 'Notice the pattern', 'Become aware of your triggers and habits.'],
    ['2', 'Interrupt the response', 'Break the automatic loop before it takes over.'],
    ['3', 'Make a better decision', 'Choose the action that aligns with your goals.'],
  ];

  return (
    <section className="how dark-section" id="how-it-works">
      <div className="section-inner">
        <motion.div className="section-heading dark-heading" {...fadeUp}>
          <SectionLabel>How It Works</SectionLabel>
          <h2>Create space between urge and action.</h2>
        </motion.div>
        <div className="steps">
          {steps.map(([number, title, text]) => (
            <motion.article key={number} {...fadeUp}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outcome() {
  return (
    <section className="outcome">
      <div className="section-inner outcome-grid">
        <motion.div className="outcome-copy" {...fadeUp}>
          <SectionLabel>The Outcome</SectionLabel>
          <h2>Take back control.</h2>
          <p>
            This isn't about perfection.
            <br />
            It's about building control, one decision at a time.
          </p>
        </motion.div>
        <motion.div className="outcome-still" {...fadeUp} transition={{ duration: 0.65, delay: 0.08 }}>
          <img src={bottleSideBySide} alt="Reclaim supplement bottle front and back labels" />
        </motion.div>
      </div>
    </section>
  );
}

function EarlyAccess({ onJoinClick }: { onJoinClick: () => void }) {
  return (
    <section className="early-access" id="early-access">
      <div className="section-inner">
        <motion.div className="waitlist-card" {...fadeUp}>
          <h2>Be first to experience Reclaim</h2>
          <p>Join the early access list for launch updates and exclusive access.</p>
          <button className="button button-dark" type="button" onClick={onJoinClick}>
            Join Early Access
          </button>
          <small>No spam. Just launch updates and early access.</small>
        </motion.div>
      </div>
    </section>
  );
}

function WaitlistModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <motion.div
        className="waitlist-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-modal-title"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Close early access form" onClick={onClose}>
          <X />
        </button>
        <SectionLabel>Early Access</SectionLabel>
        <h2 id="waitlist-modal-title">Join the Reclaim waitlist</h2>
        <p>Enter your name and email for launch updates and exclusive early access.</p>
        <WaitlistForm />
        <small>No spam. Just launch updates and early access.</small>
      </motion.div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner">
        <div className="footer-top">
          <Logo />
          <nav aria-label="Footer navigation">
            {[...navItems, { label: 'Contact', href: '#early-access' }].map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <p>
          *These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    </footer>
  );
}

function App() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <>
      <Header onJoinClick={() => setIsWaitlistOpen(true)} />
      <main>
        <Hero onJoinClick={() => setIsWaitlistOpen(true)} />
        <Problem />
        <Insight />
        <Product />
        <HowItWorks />
        <Outcome />
        <EarlyAccess onJoinClick={() => setIsWaitlistOpen(true)} />
      </main>
      <Footer />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
    </>
  );
}

export default App;
