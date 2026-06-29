import { useEffect, useState } from 'react';
import {
  Database,
  LineChart,
  Search,
  Workflow,
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';

/* ----------------------------------------------------------------------- */
/* Contact details (single source of truth)                                 */
/* ----------------------------------------------------------------------- */
const CONTACT = {
  name: 'Prajwal Ayyanahalli Math',
  role: 'Data-Driven Growth Marketer & Analytics Specialist',
  location: 'Mississauga, Ontario',
  email: 'am.prajwal@gmail.com',
  phoneDisplay: '(437) 263-4108',
  phoneTel: '+14372634108',
  whatsapp: 'https://wa.me/14372634108?text=Hi%20Prajwal%2C%20I%27d%20like%20to%20talk%20about%20a%20project.',
  linkedin: 'https://www.linkedin.com/in/amprajwal/',
};

/* ----------------------------------------------------------------------- */
/* Content                                                                   */
/* ----------------------------------------------------------------------- */
const STATS = [
  { value: '63%', delta: true, label: 'YoY direct sales growth, automotive' },
  { value: '$52\u2009\u2192\u2009$34', delta: false, label: 'Cost per qualified lead, reduced' },
  { value: '116%', delta: true, label: 'Avg. organic traffic growth' },
  { value: '5 yrs', delta: false, label: 'Across automotive, B2B & travel' },
];

const SERVICES = [
  {
    icon: Database,
    title: 'sGTM & Advanced Analytics',
    body: 'Server-side GTM, offline conversion tracking, and BigQuery + Looker Studio pipelines that survive ad-blockers and privacy changes, and attribute every dollar of spend to revenue.',
    tags: ['Server-side GTM', 'BigQuery', 'GA4', 'Looker Studio'],
  },
  {
    icon: LineChart,
    title: 'Performance Marketing',
    body: 'Paid search and paid social across Google, Meta, and TikTok, tuned to lower cost per qualified lead and pour budget into what actually converts.',
    tags: ['Google Ads', 'Meta', 'TikTok', 'CRO / A/B'],
  },
  {
    icon: Search,
    title: 'SEO & Web Builds',
    body: 'Technical SEO, headless CMS migrations on Drupal and Strapi, and fast, crawlable websites that compound organic traffic over time.',
    tags: ['Technical SEO', 'Drupal', 'Strapi', 'React / Next.js'],
  },
  {
    icon: Workflow,
    title: 'MarTech & Lead Automation',
    body: 'Make, Zapier, Twilio, and CRM workflows that qualify inbound leads the moment they arrive and hand sales a warm, routed prospect.',
    tags: ['Make', 'Zapier', 'Twilio', 'Salesforce / HubSpot'],
  },
];

const WORK = [
  {
    company: 'Ride Automotive Group',
    place: 'Oakville, Canada',
    role: 'Digital Marketing & SEO Specialist',
    period: 'Oct 2024 \u2014 Present',
    featured: true,
    summary:
      'Own the full digital stack across multiple dealership domains, from server-side tracking to paid media and organic.',
    metrics: [
      { v: '+63%', d: true, k: 'YoY direct sales' },
      { v: '$52\u2009\u2192\u2009$34', d: false, k: 'Cost per qualified lead' },
      { v: '+116%', d: true, k: 'Organic visitors' },
      { v: '+50%', d: true, k: 'Page load speed' },
    ],
    points: [
      'Engineered server-side GTM and offline conversion tracking across multiple domains to bypass ad-blockers and feed cleaner signal to ad algorithms.',
      'Built an end-to-end BigQuery + Looker Studio warehouse over CRM and marketing data, cutting cost per qualified lead from $52 to $34.',
      'Scaled SEM and paid social on Google, Meta, and TikTok, driving up to a 63% YoY increase in direct sales.',
      'Automated lead qualification and nurture with Make, Zapier, Twilio, and Listmonk, reclaiming up to 26% of otherwise-lost sales.',
    ],
  },
  {
    company: 'Allseating',
    place: 'Mississauga, Canada',
    role: 'Digital Marketing & SEO Specialist',
    period: 'May 2023 \u2014 Oct 2024',
    featured: false,
    summary: 'Led B2B demand generation and a full technical web migration for a commercial furniture manufacturer.',
    metrics: [
      { v: '$34', d: false, k: 'B2B CPL vs $62 avg' },
      { v: '+41%', d: true, k: 'Site traffic, lower CPC' },
      { v: '+25%', d: true, k: 'Organic visitors' },
    ],
    points: [
      'Ran multi-channel paid search and social for major industry events, generating high-intent B2B leads at $34 CPL, nearly half the $62 industry average.',
      'Led a website migration to Drupal with full technical-SEO compliance, lifting organic visitors 25%.',
      'Built a custom internal portal on Strapi to centralize sales tools, contracts, and dealer information.',
    ],
  },
  {
    company: 'Thrillophilia',
    place: 'India',
    role: 'Performance Marketing Specialist',
    period: 'Feb 2022 \u2014 Aug 2022',
    featured: false,
    summary: 'Scaled performance marketing and lifecycle email for a high-volume travel marketplace.',
    metrics: [
      { v: '6.3%', d: true, k: 'Record conversion rate' },
      { v: '200k/day', d: false, k: 'Email scaled from zero' },
      { v: '+35%', d: true, k: 'ROI via CRM automation' },
    ],
    points: [
      'Managed a $45,000 monthly budget across email and PPC on Google and Meta.',
      'Scaled promotional email from 0 to 200,000 sends per day at a 20% average open rate.',
      'Partnered with engineering on CRM automation that lifted ROI by 35%.',
    ],
  },
  {
    company: 'UrbaneMedia',
    place: 'India',
    role: 'Freelance Web Developer & Digital Marketer',
    period: 'Jul 2019 \u2014 Dec 2020',
    featured: false,
    summary: 'Designed and shipped custom websites and ran paid campaigns for a roster of B2B and B2C clients.',
    metrics: [{ v: '+20%', d: true, k: 'Avg. lead generation' }],
    points: [
      'Designed and built custom websites with WordPress, CSS, and JavaScript.',
      'Managed paid search and social for multiple clients, averaging a 20% lift in lead generation.',
    ],
  },
];

const TOOLKIT = [
  { group: 'Analytics & Data', items: ['Server-side GTM', 'GTM', 'GA4', 'BigQuery', 'SQL', 'Looker Studio', 'Tableau', 'Mixpanel'] },
  { group: 'Paid Media', items: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Microsoft Ads', 'CRO', 'A/B Testing'] },
  { group: 'SEO & Web', items: ['Technical SEO', 'Drupal', 'Strapi', 'WordPress', 'React / Next.js', 'Node.js', 'Python'] },
  { group: 'Automation & CRM', items: ['Make', 'Zapier', 'Twilio', 'Listmonk', 'Salesforce', 'HubSpot', 'Pipedrive'] },
];

const EDUCATION = [
  { title: 'PG Diploma, Global Business Management', org: 'Sault Trios College, Canada', period: 'Aug 2022 \u2014 Apr 2024' },
  { title: 'B.E. Computer Engineering', org: 'Pimpri Chinchwad College of Engineering, Pune University', period: 'Aug 2017 \u2014 Jun 2021' },
];

const CERTS = [
  'Google Analytics Certified',
  'IBM Data Science Professional',
  'Advanced Digital Marketing \u2014 9 CGPA, top of batch (Pune University)',
  'Published ML research, IRJET',
];

/* ----------------------------------------------------------------------- */
/* Small building blocks                                                     */
/* ----------------------------------------------------------------------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Eyebrow = ({ index, children }) => (
  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-faint">
    {index && <span className="text-accent">{index}</span>}
    <span>{children}</span>
    <span className="h-px flex-1 bg-line" />
  </div>
);

const Delta = () => (
  <span aria-hidden="true" className="mr-1 text-accent">
    {'\u25B2'}
  </span>
);

/* ----------------------------------------------------------------------- */
/* Sections                                                                  */
/* ----------------------------------------------------------------------- */
const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-ink">
          Prajwal A. Math<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight size={15} />
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-base font-medium text-ink hover:bg-accent-soft"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-base font-medium text-paper"
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative scroll-mt-24 px-5 pt-32 pb-16 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted reveal">
          Growth Marketer · Analytics Engineer · {CONTACT.location}
        </div>

        <h1 className="reveal mt-6 max-w-4xl font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          Marketing, <span className="text-accent">engineered</span> for measurable growth.
        </h1>

        <p className="reveal mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          I&rsquo;m Prajwal &mdash; a data-driven growth marketer with a computer-engineering background. I build the
          server-side tracking, BI pipelines, and paid + organic programs that tie every dollar of spend back to revenue.
        </p>

        <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
          >
            Get in touch <ArrowRight size={16} />
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            See the work
          </a>
        </div>

        {/* Stat readout */}
        <div className="reveal mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-card p-5 sm:p-6">
              <div className="font-mono text-2xl font-medium tabular-nums text-ink sm:text-3xl">
                {s.delta && <Delta />}
                {s.value}
              </div>
              <div className="mt-2 text-xs leading-snug text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index="01">What I do</Eyebrow>
        <h2 className="reveal mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Full-funnel growth, built on clean data.
        </h2>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="reveal group bg-card p-7 transition-colors hover:bg-accent-soft/40 sm:p-9">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform group-hover:scale-110">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ item }) {
  return (
    <article
      className={`reveal rounded-2xl border border-line bg-card p-7 sm:p-9 ${
        item.featured ? 'ring-1 ring-accent/25' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink">{item.company}</h3>
            {item.featured && (
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                Current
              </span>
            )}
          </div>
          <div className="mt-1 text-sm text-muted">
            {item.role} · {item.place}
          </div>
        </div>
        <div className="font-mono text-xs text-faint">{item.period}</div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>

      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-line py-5">
        {item.metrics.map((m) => (
          <div key={m.k}>
            <div className="font-mono text-xl font-medium tabular-nums text-ink">
              {m.d && <Delta />}
              {m.v}
            </div>
            <div className="mt-0.5 text-xs text-muted">{m.k}</div>
          </div>
        ))}
      </div>

      <ul className="mt-5 space-y-2.5">
        {item.points.map((p, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/80">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index="02">Selected work</Eyebrow>
        <h2 className="reveal mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Real numbers, in down markets and up.
        </h2>
        <div id="experience" className="mt-12 scroll-mt-24 space-y-6">
          {WORK.map((item) => (
            <WorkCard key={item.company} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index="03">Toolkit & background</Eyebrow>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">The toolkit</h2>
            <div className="mt-6 space-y-6">
              {TOOLKIT.map((t) => (
                <div key={t.group}>
                  <div className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{t.group}</div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {t.items.map((i) => (
                      <span key={i} className="rounded-lg border border-line bg-card px-3 py-1.5 text-sm text-ink/80">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Education</h2>
            <div className="mt-6 space-y-5">
              {EDUCATION.map((e) => (
                <div key={e.title} className="rounded-xl border border-line bg-card p-5">
                  <div className="font-display font-semibold text-ink">{e.title}</div>
                  <div className="mt-1 text-sm text-muted">{e.org}</div>
                  <div className="mt-2 font-mono text-xs text-faint">{e.period}</div>
                </div>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-bold tracking-tight text-ink">Certifications</h2>
            <ul className="mt-5 space-y-2.5">
              {CERTS.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}`, ext: false },
    { icon: Phone, label: 'Phone', value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phoneTel}`, ext: false },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Message me', href: CONTACT.whatsapp, ext: true },
    { icon: Linkedin, label: 'LinkedIn', value: '/in/amprajwal', href: CONTACT.linkedin, ext: true },
  ];
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="reveal overflow-hidden rounded-3xl bg-ink px-7 py-14 text-paper sm:px-12 sm:py-16">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-paper/60">Let&rsquo;s talk</div>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Open to full-time roles and high-impact freelance projects.
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-paper/70">
            Tell me what you&rsquo;re trying to grow. The fastest way to reach me is email or WhatsApp, and I usually
            reply the same day.
          </p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <a
                  key={it.label}
                  href={it.href}
                  {...(it.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex flex-col gap-3 bg-ink p-6 transition-colors hover:bg-[#211e16]"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={20} className="text-accent" />
                    <ArrowUpRight size={16} className="text-paper/30 transition-colors group-hover:text-paper" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-paper/50">{it.label}</div>
                    <div className="mt-1 text-sm font-medium break-words">{it.value}</div>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-paper/60">
            <MapPin size={15} /> {CONTACT.location} · Serving clients across the GTA and remotely
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="font-display text-base font-bold tracking-tight text-ink">
          Prajwal A. Math<span className="text-accent">.</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <a href={`mailto:${CONTACT.email}`} className="hover:text-ink">
            Email
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            WhatsApp
          </a>
          <span className="font-mono text-xs text-faint">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-paper font-sans text-ink selection:bg-accent/15">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
