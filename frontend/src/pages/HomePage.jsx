import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  FileText,
  Globe,
  Layers,
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Radio,
} from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { AuroraBackground } from '../components/reactbits/AuroraBackground'
import { BlurText } from '../components/reactbits/BlurText'
import { ShinyText } from '../components/reactbits/ShinyText'
import { SpotlightCard } from '../components/reactbits/SpotlightCard'
import { CountUp } from '../components/reactbits/CountUp'

const PIPELINE_STEPS = [
  { label: 'Scraping website metadata & content', tag: 'Browser Agent', status: 'done' },
  { label: 'Extracting 25+ high-intent SEO keywords', tag: 'Keyword Agent', status: 'done' },
  { label: 'Scoring volume, difficulty & CPC opportunity', tag: 'Scoring Engine', status: 'done' },
  { label: 'Writing 1,300-word SEO blog post', tag: 'Blog Agent', status: 'active' },
]

const SAMPLE_KEYWORDS = [
  { kw: 'ai seo automation platform', vol: '12,400', diff: 38, score: 742, intent: 'Commercial' },
  { kw: 'automated keyword research tool', vol: '8,100', diff: 32, score: 689, intent: 'Transactional' },
  { kw: 'how to generate seo blog posts', vol: '5,400', diff: 29, score: 518, intent: 'Informational' },
]

const FEATURES = [
  {
    icon: Globe,
    title: 'Intelligent URL Scraper',
    desc: 'Fetches and parses page titles, meta descriptions, headings, and product context from any live website in seconds.',
    accent: 'var(--accent)',
  },
  {
    icon: Search,
    title: 'AI Keyword Discovery',
    desc: 'Uncovers commercial, transactional, and long-tail keywords tailored specifically to your site’s niche and offerings.',
    accent: 'var(--purple)',
  },
  {
    icon: BarChart3,
    title: 'Opportunity Scoring',
    desc: 'Ranks every keyword by search volume, ranking difficulty, CPC, and buyer intent so you target the highest-ROI terms first.',
    accent: 'var(--amber)',
  },
  {
    icon: FileText,
    title: 'Publish-Ready SEO Blogs',
    desc: 'Generates structured 1,200+ word Markdown articles with H2 sections, meta descriptions, and natural keyword placement.',
    accent: 'var(--accent)',
  },
  {
    icon: Radio,
    title: 'Live SSE Pipeline Feed',
    desc: 'Watch each LangGraph AI agent execute step by step in real time with Server-Sent Events — no blind loading spinners.',
    accent: 'var(--purple)',
  },
  {
    icon: ShieldCheck,
    title: 'Google OAuth & Cloud Sync',
    desc: 'Sign in with Google or email and access your saved projects, keyword reports, and generated articles anywhere.',
    accent: 'var(--accent)',
  },
]

const WORKFLOW = [
  {
    num: '01',
    title: 'Paste Your Website URL',
    desc: 'Create a project with any landing page, SaaS, or e-commerce URL — no complex setup or integrations needed.',
  },
  {
    num: '02',
    title: 'Multi-Agent AI Extraction',
    desc: 'LangGraph orchestrates scraping and NVIDIA NIM models to extract 25+ high-value keyword candidates.',
  },
  {
    num: '03',
    title: 'Ranked Keyword Intelligence',
    desc: 'Every keyword is scored and categorized by intent, difficulty, and CPC so you know exactly what to target.',
  },
  {
    num: '04',
    title: 'Generate & Export Content',
    desc: 'Receive a complete, SEO-structured Markdown blog post with meta description ready to publish.',
  },
]

export default function HomePage() {
  const { token } = useAuthStore()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STEPS.length)
    }, 1800)
    return () => clearInterval(id)
  }, [])

  const ctaPath = token ? '/dashboard' : '/login'

  return (
    <div style={styles.root}>
      {/* Sticky Navbar */}
      <header style={styles.navWrap}>
        <nav style={styles.nav}>
          <Link to="/" style={styles.logo}>
            <div style={styles.logoIcon}>
              <Layers size={18} color="#6ee7b7" />
            </div>
            <span style={styles.logoText}>RankForge</span>
          </Link>

          <div style={styles.navLinks}>
            <a href="#about" style={styles.navLink}>About</a>
            <a href="#features" style={styles.navLink}>Features</a>
            <a href="#how-it-works" style={styles.navLink}>How It Works</a>
          </div>

          <div style={styles.navActions}>
            <Link to="/dashboard" style={styles.ghostBtn}>Dashboard</Link>
            {token ? (
              <Link to="/dashboard" style={styles.primaryBtn}>
                Open Workspace <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link to="/login" style={styles.ghostBtn}>Sign in</Link>
                <Link to="/login" style={styles.primaryBtn}>
                  Get Started <ArrowRight size={15} />
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section with ReactBits Animations */}
      <section style={styles.heroSection}>
        <AuroraBackground />

        <div style={styles.heroInner}>
          <div style={styles.badge}>
            <Sparkles size={13} color="#6ee7b7" />
            <ShinyText text="Powered by LangGraph & NVIDIA NIM" speed={4} style={{ fontSize: 12, fontWeight: 600 }} />
          </div>

          <h1 style={styles.heroTitle}>
            <BlurText text="Turn Any URL Into High-Ranking SEO Growth." delay={65} />
          </h1>

          <p style={styles.heroSubtitle} className="fade-in">
            RankForge deploys autonomous AI agents to scrape your site, uncover high-opportunity
            keywords, and write publication-ready SEO blog posts — streamed live in seconds.
          </p>

          <div style={styles.heroCtas} className="fade-in">
            <Link to={ctaPath} style={styles.heroPrimaryBtn}>
              <Zap size={16} />
              {token ? 'Go to Dashboard' : 'Start Analyzing Free'}
              <ArrowRight size={16} />
            </Link>
            <a href="#about" style={styles.heroSecondaryBtn}>
              Explore the Platform
            </a>
          </div>

          {/* Animated Live Pipeline Preview Card */}
          <SpotlightCard
            spotlightColor="rgba(110, 231, 183, 0.12)"
            style={styles.previewCard}
          >
            <div style={styles.previewHeader}>
              <div style={styles.dots}>
                <span style={{ ...styles.dot, background: '#f87171' }} />
                <span style={{ ...styles.dot, background: '#fbbf24' }} />
                <span style={{ ...styles.dot, background: '#34d399' }} />
              </div>
              <span style={styles.previewUrl}>rankforge.ai/live-pipeline — https://yourwebsite.com</span>
              <span style={styles.livePill}>
                <span style={styles.liveDot} /> LIVE SSE
              </span>
            </div>

            <div style={styles.previewGrid}>
              {/* Left: Agent Steps */}
              <div style={styles.previewCol}>
                <div style={styles.previewColTitle}>AUTONOMOUS AGENT PIPELINE</div>
                <div style={styles.stepList}>
                  {PIPELINE_STEPS.map((s, idx) => {
                    const isCurrent = idx === activeStep
                    const isDone = idx < activeStep
                    return (
                      <div
                        key={s.label}
                        style={{
                          ...styles.stepItem,
                          borderColor: isCurrent ? 'rgba(110,231,183,0.4)' : 'var(--border)',
                          background: isCurrent ? 'rgba(110,231,183,0.06)' : 'rgba(255,255,255,0.015)',
                        }}
                      >
                        <div
                          style={{
                            ...styles.stepDot,
                            background: isCurrent || isDone ? 'var(--accent)' : 'var(--surface2)',
                            boxShadow: isCurrent ? '0 0 12px rgba(110,231,183,0.7)' : 'none',
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{s.label}</div>
                          <div style={{ fontSize: 11, color: 'var(--text3)' }}>{s.tag}</div>
                        </div>
                        <span style={{ fontSize: 11, color: isCurrent || isDone ? 'var(--accent)' : 'var(--text3)' }}>
                          {isDone ? 'Done' : isCurrent ? 'Running…' : 'Queued'}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right: Sample Ranked Keywords */}
              <div style={styles.previewCol}>
                <div style={styles.previewColTitle}>TOP SCORED KEYWORDS</div>
                <div style={styles.kwList}>
                  {SAMPLE_KEYWORDS.map((k) => (
                    <div key={k.kw} style={styles.kwRow}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{k.kw}</div>
                        <div style={{ fontSize: 11, color: 'var(--text2)' }}>
                          Vol: {k.vol} · KD: {k.diff} · <span style={{ color: 'var(--purple)' }}>{k.intent}</span>
                        </div>
                      </div>
                      <div style={styles.kwScore}>{k.score}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Animated Stats Strip */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          {[
            { num: 25, suffix: '+', label: 'Ranked Keywords Per Run' },
            { num: 1200, suffix: '+', label: 'Words Per SEO Blog Post' },
            { num: 4, suffix: '', label: 'Specialized AI Agents' },
            { num: 30, prefix: '< ', suffix: 's', label: 'End-to-End Live Analysis' },
          ].map((stat) => (
            <div key={stat.label} style={styles.statBox}>
              <div style={styles.statNum}>
                <CountUp to={stat.num} prefix={stat.prefix || ''} suffix={stat.suffix} />
              </div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About the Platform */}
      <section id="about" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.aboutGrid}>
            <div>
              <span style={styles.eyebrow}>ABOUT THE PLATFORM</span>
              <h2 style={styles.sectionTitle}>
                Built for founders, marketers, and teams who want organic traffic without manual guesswork.
              </h2>
            </div>
            <div style={styles.aboutBody}>
              <p style={styles.paragraph}>
                Traditional SEO tools dump thousands of raw spreadsheets on you and leave you to figure
                out what to write. <strong style={{ color: 'var(--text)' }}>RankForge</strong> flips the
                workflow around: give it a single URL and its LangGraph agent pipeline reads your site,
                identifies what your audience is actually searching for, scores every opportunity, and
                drafts a full SEO-optimized article tailored to your brand.
              </p>
              <p style={styles.paragraph}>
                Backed by <strong style={{ color: 'var(--accent)' }}>NVIDIA NIM</strong> inference,{' '}
                <strong style={{ color: 'var(--text)' }}>PostgreSQL</strong> persistence, and{' '}
                <strong style={{ color: 'var(--text)' }}>Google OAuth</strong>, every project, keyword
                report, and generated blog post stays organized in one fast workspace.
              </p>
              <div style={styles.founderBadge}>
                <span style={{ color: 'var(--text3)', fontSize: 12 }}>FOUNDED BY</span>
                <strong style={{ color: 'var(--text)', fontSize: 14 }}>Amaan Chauhan</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid with ReactBits SpotlightCards */}
      <section id="features" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <span style={styles.eyebrow}>CAPABILITIES</span>
            <h2 style={styles.sectionTitle}>Everything you need to go from URL to first-page content</h2>
          </div>

          <div style={styles.featuresGrid}>
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <SpotlightCard key={f.title} style={styles.featureCard}>
                  <div style={styles.featureInner}>
                    <div style={{ ...styles.featureIcon, borderColor: 'var(--border-hover)' }}>
                      <Icon size={20} color={f.accent} />
                    </div>
                    <h3 style={styles.featureTitle}>{f.title}</h3>
                    <p style={styles.featureDesc}>{f.desc}</p>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <span style={styles.eyebrow}>HOW IT WORKS</span>
            <h2 style={styles.sectionTitle}>Four automated steps. Zero spreadsheets.</h2>
          </div>

          <div style={styles.workflowGrid}>
            {WORKFLOW.map((step) => (
              <SpotlightCard key={step.num} style={styles.workflowCard}>
                <div style={styles.workflowInner}>
                  <span style={styles.workflowNum}>{step.num}</span>
                  <h3 style={styles.featureTitle}>{step.title}</h3>
                  <p style={styles.featureDesc}>{step.desc}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <SpotlightCard
            spotlightColor="rgba(110, 231, 183, 0.18)"
            style={styles.ctaCard}
          >
            <div style={styles.ctaInner}>
              <h2 style={styles.ctaTitle}>Ready to rank higher with AI?</h2>
              <p style={styles.ctaSub}>
                Sign in with Google and run your first full SEO keyword & blog analysis in under 30 seconds.
              </p>
              <Link to={ctaPath} style={styles.heroPrimaryBtn}>
                {token ? 'Open Your Workspace' : 'Launch RankForge Free'}
                <ArrowRight size={16} />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <Layers size={16} color="#6ee7b7" />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>RankForge</span>
          </div>
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>
            Built by <strong style={{ color: 'var(--text2)' }}>Amaan Chauhan</strong> · AI SEO Keyword Research & Blog Generation Platform
          </span>
        </div>
      </footer>
    </div>
  )
}

const styles = {
  root: {
    minHeight: '100vh',
    background: 'var(--bg)',
    color: 'var(--text)',
    overflowX: 'hidden',
  },
  navWrap: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'rgba(10, 10, 15, 0.78)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    borderBottom: '1px solid var(--border)',
  },
  nav: {
    maxWidth: 1160,
    margin: '0 auto',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    width: 34,
    height: 34,
    background: 'var(--accent-dim)',
    border: '1px solid var(--accent-glow)',
    borderRadius: 9,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text)',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 28,
  },
  navLink: {
    fontSize: 14,
    color: 'var(--text2)',
    transition: 'color 0.2s',
  },
  navActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  ghostBtn: {
    fontSize: 14,
    color: 'var(--text2)',
    padding: '8px 14px',
    borderRadius: 'var(--radius-sm)',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--accent)',
    color: '#0a0a0f',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 13,
    padding: '9px 16px',
    borderRadius: 'var(--radius-sm)',
  },
  heroSection: {
    position: 'relative',
    padding: '84px 24px 64px',
  },
  heroInner: {
    position: 'relative',
    zIndex: 1,
    maxWidth: 1040,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(110, 231, 183, 0.08)',
    border: '1px solid rgba(110, 231, 183, 0.25)',
    borderRadius: 100,
    padding: '6px 14px',
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 'clamp(2.4rem, 5vw, 4rem)',
    fontWeight: 800,
    letterSpacing: '-0.03em',
    lineHeight: 1.08,
    maxWidth: 820,
    marginBottom: 20,
    justifyContent: 'center',
  },
  heroSubtitle: {
    fontSize: 17,
    color: 'var(--text2)',
    maxWidth: 640,
    lineHeight: 1.65,
    marginBottom: 32,
  },
  heroCtas: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    flexWrap: 'wrap',
    marginBottom: 52,
  },
  heroPrimaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--accent)',
    color: '#0a0a0f',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 15,
    padding: '14px 24px',
    borderRadius: 'var(--radius)',
    boxShadow: '0 0 32px rgba(110, 231, 183, 0.25)',
  },
  heroSecondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--surface)',
    color: 'var(--text)',
    border: '1px solid var(--border-hover)',
    fontWeight: 500,
    fontSize: 15,
    padding: '14px 24px',
    borderRadius: 'var(--radius)',
  },
  previewCard: {
    width: '100%',
    textAlign: 'left',
    boxShadow: 'var(--shadow-lg)',
  },
  previewHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '12px 18px',
    borderBottom: '1px solid var(--border)',
    background: 'rgba(255,255,255,0.02)',
    flexWrap: 'wrap',
  },
  dots: { display: 'flex', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: '50%', display: 'inline-block' },
  previewUrl: { fontSize: 12, color: 'var(--text3)', fontFamily: 'monospace' },
  livePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--accent)',
    background: 'var(--accent-dim)',
    padding: '3px 10px',
    borderRadius: 100,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--accent)',
    animation: 'pulse 1.4s ease-in-out infinite',
  },
  previewGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 20,
    padding: 22,
  },
  previewCol: { display: 'flex', flexDirection: 'column', gap: 12 },
  previewColTitle: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.08em',
    color: 'var(--text3)',
  },
  stepList: { display: 'flex', flexDirection: 'column', gap: 8 },
  stepItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 12px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    transition: 'all 0.3s ease',
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
    transition: 'all 0.3s ease',
  },
  kwList: { display: 'flex', flexDirection: 'column', gap: 10 },
  kwRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '12px 14px',
    borderRadius: 'var(--radius-sm)',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border)',
  },
  kwScore: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 15,
    color: 'var(--accent)',
    background: 'var(--accent-dim)',
    padding: '4px 10px',
    borderRadius: 8,
  },
  statsSection: {
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)',
    background: 'var(--bg2)',
    padding: '36px 24px',
  },
  statsGrid: {
    maxWidth: 1040,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 24,
    textAlign: 'center',
  },
  statBox: { display: 'flex', flexDirection: 'column', gap: 4 },
  statNum: {
    fontFamily: 'var(--font-display)',
    fontSize: 34,
    fontWeight: 800,
    color: 'var(--accent)',
  },
  statLabel: { fontSize: 13, color: 'var(--text2)' },
  section: { padding: '80px 24px' },
  container: { maxWidth: 1120, margin: '0 auto' },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 40,
    alignItems: 'start',
  },
  aboutBody: { display: 'flex', flexDirection: 'column', gap: 16 },
  paragraph: { fontSize: 15, color: 'var(--text2)', lineHeight: 1.75 },
  founderBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    alignSelf: 'flex-start',
    marginTop: 4,
    padding: '8px 14px',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--surface)',
    border: '1px solid var(--border-hover)',
  },
  eyebrow: {
    display: 'inline-block',
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: 'var(--accent)',
    marginBottom: 10,
  },
  sectionHeader: { maxWidth: 640, marginBottom: 44 },
  sectionTitle: {
    fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
    fontWeight: 700,
    color: 'var(--text)',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: 20,
  },
  featureCard: { height: '100%' },
  featureInner: {
    padding: 26,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  featureTitle: { fontSize: 17, fontWeight: 700, color: 'var(--text)' },
  featureDesc: { fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 },
  workflowGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: 18,
  },
  workflowCard: { height: '100%' },
  workflowInner: {
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  workflowNum: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 800,
    color: 'var(--accent)',
    opacity: 0.85,
  },
  ctaSection: { padding: '24px 24px 80px' },
  ctaCard: {
    background: 'linear-gradient(135deg, rgba(110,231,183,0.08), rgba(167,139,250,0.06))',
    border: '1px solid rgba(110,231,183,0.22)',
  },
  ctaInner: {
    padding: '56px 28px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: 16,
  },
  ctaTitle: { fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', fontWeight: 800 },
  ctaSub: { fontSize: 15, color: 'var(--text2)', maxWidth: 520, marginBottom: 8 },
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '28px 24px',
  },
  footerInner: {
    maxWidth: 1120,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
}
