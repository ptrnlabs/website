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

const homeNavItems = [
  { label: 'Product', href: '#product' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Science', href: '#science' },
  { label: 'About', href: '#about' },
];

const homeBeliefCards = [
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

const approachCards = [
  { icon: CircleDot, title: 'Inputs', text: 'The signals and conditions shaping each decision.' },
  { icon: Target, title: 'Triggers', text: 'The cues that activate automatic behavior.' },
  { icon: RotateCcw, title: 'Loops', text: 'The patterns that keep actions repeating.' },
];

const principleCards = [
  { title: 'Control over chaos', text: 'Build the pause before the pattern takes over.' },
  { title: 'Clarity over noise', text: 'Create cleaner conditions for better decisions.' },
  { title: 'Systems over willpower', text: 'Change the environment around the behavior.' },
  { title: 'Progress over perfection', text: 'Move one decision at a time.' },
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

function Section({
  id,
  tone = 'light',
  className = '',
  children,
}: {
  id?: string;
  tone?: 'light' | 'warm' | 'dark';
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`home-section home-section-${tone} ${className}`}>
      <div className="section-inner">{children}</div>
    </section>
  );
}

function Button({
  href,
  variant = 'dark',
  children,
}: {
  href: string;
  variant?: 'dark' | 'light';
  children: ReactNode;
}) {
  return (
    <a className={`button ${variant === 'dark' ? 'button-dark' : 'button-light'}`} href={href}>
      {children}
    </a>
  );
}

function IconCircle({ children }: { children: ReactNode }) {
  return <span className="icon-circle">{children}</span>;
}

function Card({
  title,
  text,
  icon,
  tone = 'light',
  index,
}: {
  title: string;
  text: string;
  icon?: ReactNode;
  tone?: 'light' | 'dark';
  index?: string;
}) {
  return (
    <motion.article className={`home-card home-card-${tone}`} {...fadeUp}>
      {index && <span className="home-card-index">{index}</span>}
      {icon && <IconCircle>{icon}</IconCircle>}
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.article>
  );
}

function HomeLogo() {
  return (
    <a className="logo" href="/" aria-label="PTRN Labs home">
      PTRN LABS
    </a>
  );
}

function HomeHeader() {
  return (
    <header className="site-header">
      <div className="section-inner header-inner">
        <HomeLogo />
        <nav aria-label="Primary navigation">
          {homeNavItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button-dark header-cta" href="#early-access">
          Join Early Access
        </a>
      </div>
    </header>
  );
}

function HomeHero() {
  return (
    <Section className="home-hero">
      <div className="home-hero-grid">
        <motion.div className="home-hero-copy" {...fadeUp}>
          <SectionLabel>PTRN Labs</SectionLabel>
          <h1>Rewriting human behavior.</h1>
          <p>We build systems to help people take back control of their habits.</p>
          <p className="home-secondary-line">
            Because behavior isn&apos;t a willpower problem. It&apos;s a pattern problem.
          </p>
          <div className="home-hero-actions">
            <Button href="/reclaim/">Explore Reclaim</Button>
            <Button href="#early-access" variant="light">
              Join Early Access
            </Button>
          </div>
          <div className="trust-row" aria-label="Product trust signals">
            <span>Science-backed ingredients</span>
            <span>Clean formulation</span>
            <span>Designed for daily use</span>
          </div>
        </motion.div>
        <motion.div className="home-hero-visual" {...fadeUp} transition={{ duration: 0.65, delay: 0.08 }}>
          <div className="home-product-stage">
            <img src={reclaimFront} alt="Reclaim supplement bottle" />
            <span />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function HomeBelief() {
  return (
    <Section id="about" tone="dark" className="home-belief">
      <motion.div className="home-copy-block dark-heading" {...fadeUp}>
        <SectionLabel>The Belief</SectionLabel>
        <h2>Most people don&apos;t lack discipline.</h2>
        <p>
          Modern life is engineered to pull your attention, shape your behavior, and keep you in
          loops you didn&apos;t choose.
        </p>
        <p>Endless scrolling. Instant gratification. Constant stimulation.</p>
        <p>Over time, these patterns become automatic.</p>
        <p>We blame ourselves for a lack of control.</p>
        <p>But what if the problem isn&apos;t you?</p>
        <p>What if it&apos;s the system?</p>
      </motion.div>
      <div className="home-card-grid home-card-grid-3 home-card-grid-offset">
        {homeBeliefCards.map(({ icon: Icon, title, text }, index) => (
          <Card
            key={title}
            title={title}
            text={text}
            icon={<Icon />}
            tone="dark"
            index={`0${index + 1}`}
          />
        ))}
      </div>
    </Section>
  );
}

function HomeApproach() {
  return (
    <Section id="how-it-works">
      <motion.div className="home-copy-block" {...fadeUp}>
        <SectionLabel>Our Approach</SectionLabel>
        <h2>Behavior is a system.</h2>
        <p>
          At PTRN Labs, we approach behavior the same way we approach any system: understand the
          inputs, map the triggers, identify the loops, then change them.
        </p>
        <p>
          Real change doesn&apos;t happen through willpower alone. It happens when you support both
          the biological and behavioral systems behind decision-making.
        </p>
      </motion.div>
      <div className="home-card-grid home-card-grid-3 home-card-grid-offset">
        {approachCards.map(({ icon: Icon, title, text }, index) => (
          <Card key={title} title={title} text={text} icon={<Icon />} index={`0${index + 1}`} />
        ))}
      </div>
    </Section>
  );
}

function HomeNaturalSupport() {
  return (
    <Section id="product" tone="warm" className="home-natural">
      <div className="home-split">
        <motion.div className="home-copy-block" {...fadeUp}>
          <SectionLabel>Natural Support</SectionLabel>
          <h2>Built on natural, science-backed ingredients.</h2>
          <p>Your ability to make decisions isn&apos;t just mental - it&apos;s biological.</p>
          <p>
            Neurotransmitters, stress response, and cognitive load all influence how you react in
            the moment.
          </p>
          <p>
            We focus on clean, well-researched ingredients that support impulse regulation, stress
            resilience, and mental clarity.
          </p>
          <p>Not to override your behavior - but to support it.</p>
        </motion.div>
        <div className="ingredient-preview-grid">
          {ingredients.map(({ icon: Icon, title, text }) => (
            <Card key={title} title={title} text={text} icon={<Icon />} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function HomeExpertise() {
  return (
    <Section id="science" tone="dark" className="home-expertise">
      <motion.div className="home-copy-block dark-heading" {...fadeUp}>
        <SectionLabel>Built From Systems Thinking</SectionLabel>
        <h2>Small inputs drive large outcomes.</h2>
        <p>
          PTRN Labs was founded on years of experience building systems that influence behavior at
          scale.
        </p>
        <p>
          From digital platforms to decision engines, we&apos;ve seen how small inputs can shape
          large outcomes.
        </p>
        <p>Now we&apos;re applying that same thinking to something more important: your habits.</p>
        <p>
          Because the same principles that shape behavior at scale can help people take control of
          their own.
        </p>
      </motion.div>
    </Section>
  );
}

function HomePrinciples() {
  return (
    <Section>
      <motion.div className="home-copy-block" {...fadeUp}>
        <h2>What we stand for</h2>
      </motion.div>
      <div className="home-card-grid home-card-grid-4">
        {principleCards.map((card, index) => (
          <Card key={card.title} title={card.title} text={card.text} index={`0${index + 1}`} />
        ))}
      </div>
    </Section>
  );
}

function HomeOutcome() {
  return (
    <Section className="home-outcome">
      <motion.div className="home-outcome-copy" {...fadeUp}>
        <SectionLabel>The Outcome</SectionLabel>
        <h2>Take back control.</h2>
        <p>
          This isn&apos;t about becoming perfect.
          <br />
          It&apos;s about creating space.
          <br />
          Space to pause.
          <br />
          Space to think.
          <br />
          Space to choose.
          <br />
          One decision at a time.
        </p>
        <Button href="/reclaim/">Explore Reclaim</Button>
      </motion.div>
    </Section>
  );
}

function HomeEmailForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('PTRN Labs early access signup:', email);
    setSubmitted(true);
    setEmail('');
  }

  return (
    <form className="home-email-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="home-email">
        Email address
      </label>
      <input
        id="home-email"
        type="email"
        value={email}
        autoComplete="email"
        placeholder="Enter your email address"
        required
        onChange={(event) => setEmail(event.target.value)}
      />
      <button className="button button-dark" type="submit">
        Join Early Access
      </button>
      {submitted && (
        <p className="form-message form-message-success" role="status">
          You&apos;re on the list.
        </p>
      )}
    </form>
  );
}

function HomeEarlyAccess() {
  return (
    <section className="early-access home-early-access" id="early-access">
      <div className="section-inner">
        <motion.div className="waitlist-card" {...fadeUp}>
          <h2>Join PTRN Labs</h2>
          <p>Be the first to experience what we&apos;re building.</p>
          <HomeEmailForm />
          <small>No spam. Just launch updates and early access.</small>
        </motion.div>
      </div>
    </section>
  );
}

function HomeFooter() {
  return (
    <footer className="footer">
      <div className="section-inner">
        <div className="footer-top">
          <HomeLogo />
          <nav aria-label="Footer navigation">
            {[...homeNavItems, { label: 'Contact', href: '#early-access' }].map((item) => (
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

function HomePage() {
  return (
    <>
      <HomeHeader />
      <main>
        <HomeHero />
        <HomeBelief />
        <HomeApproach />
        <HomeNaturalSupport />
        <HomeExpertise />
        <HomePrinciples />
        <HomeOutcome />
        <HomeEarlyAccess />
      </main>
      <HomeFooter />
    </>
  );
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
  const isReclaimPage = window.location.pathname.startsWith('/reclaim');
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  if (!isReclaimPage) {
    return <HomePage />;
  }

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


