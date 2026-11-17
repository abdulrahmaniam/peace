import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  CircleDot,
  Code2,
  Crown,
  Dumbbell,
  Github,
  Instagram,
  Mail,
  MessageCircle,
  Mic2,
  ShieldCheck,
  Sparkles,
  Youtube,
} from 'lucide-react'
import { BackgroundCanvas } from './components/BackgroundCanvas'
import { CustomCursor } from './components/CustomCursor'
import { Navigation } from './components/Navigation'
import { ProjectVisual } from './components/ProjectVisual'
import { SectionHeading } from './components/SectionHeading'
import { featuredProjects, labProjects, venture, type Project } from './data/projects'

const avatarUrl = 'https://avatars.githubusercontent.com/u/264323015?v=4'

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" data-cursor="open">
      {children}
    </a>
  )
}

function FeaturedCard({ project, position }: { project: Project; position: number }) {
  return (
    <motion.article
      className={`featured-card ${position === 0 ? 'featured-card-main' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
      variants={reveal}
      transition={{ duration: 0.72, delay: position * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--project-accent': project.accent } as React.CSSProperties}
    >
      <div className="featured-copy">
        <div className="project-meta">
          <span>{project.eyebrow}</span>
          <span className="project-status"><i />{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <span>{project.role}</span>
          {project.href && (
            <ExternalLink href={project.href} className="round-link">
              <span className="sr-only">Visit {project.name}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </ExternalLink>
          )}
        </div>
      </div>
      <ProjectVisual id={project.id} accent={project.accent} />
    </motion.article>
  )
}

function LabCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <ProjectVisual id={project.id} accent={project.accent} />
      <div className="lab-card-copy">
        <div className="lab-index">0{index + 1}</div>
        <div>
          <span className="lab-status">{project.status}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
        <div className="lab-role">
          {project.role}
          {project.href && <ArrowUpRight size={16} aria-hidden="true" />}
        </div>
      </div>
    </>
  )

  const className = `lab-card lab-card-${index + 1}`
  return (
    <motion.article
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.66, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--project-accent': project.accent } as React.CSSProperties}
    >
      {project.href ? (
        <ExternalLink href={project.href} className="lab-card-link">{content}</ExternalLink>
      ) : content}
    </motion.article>
  )
}

const connectionPaths = {
  student: {
    label: 'Student',
    title: 'Bring an idea, a question, or a disagreement.',
    copy: 'I like conversations that leave both people thinking differently. Say hello, challenge a thought, or invite me to a debate.',
    cta: 'Start a conversation',
  },
  builder: {
    label: 'Builder',
    title: 'Let us compare notes, then build something useful.',
    copy: 'Explore the public work, bring a serious idea, and tell me why it deserves to exist. I am open when the purpose is right.',
    cta: 'Propose a collaboration',
  },
  organization: {
    label: 'Organization',
    title: 'Not for hire. Still open to the right table.',
    copy: 'I am not looking for conventional employment, but meaningful partnerships and ambitious problems are always worth a conversation.',
    cta: 'Discuss a partnership',
  },
} as const

type ConnectionPath = keyof typeof connectionPaths

function App() {
  const reducedMotion = useReducedMotion()
  const [connectionPath, setConnectionPath] = useState<ConnectionPath>('student')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const connectionKeys = Object.keys(connectionPaths) as ConnectionPath[]
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, reducedMotion ? 0 : 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0.18])
  const selectedConnection = connectionPaths[connectionPath]

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!direction) return
    event.preventDefault()
    const next = (index + direction + connectionKeys.length) % connectionKeys.length
    setConnectionPath(connectionKeys[next])
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <BackgroundCanvas />
      <CustomCursor />
      <Navigation />

      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <motion.div className="hero-inner" style={{ y: heroY, opacity: heroOpacity }}>
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                className="hero-overline"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <span><i /> Islamabad, Pakistan</span>
                <span>Founder · builder · independent thinker</span>
              </motion.div>

              <h1 id="hero-title">
                <motion.span
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  I build what I
                </motion.span>
                <motion.span
                  className="hero-serif"
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.19, ease: [0.16, 1, 0.3, 1] }}
                >
                  wish existed.
                </motion.span>
              </h1>

              <motion.div
                className="hero-bottom"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.72 }}
              >
                <p>
                  I question what others accept and try to do good without losing myself in the noise.
                  Online, I am <strong>Peace</strong> <span>@peacelover3</span>.
                </p>
                <div className="hero-actions">
                  <a className="primary-button" href="#work" data-cursor="view">
                    Explore the work <ArrowDown size={17} aria-hidden="true" />
                  </a>
                  <a className="text-button" href="#contact">
                    Know why I build <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.aside
              className="hero-identity"
              initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="Peace"
            >
              <div className="avatar-orbit orbit-a" />
              <div className="avatar-orbit orbit-b" />
              <div className="avatar-frame">
                <img src={avatarUrl} alt="Peace's GitHub avatar" />
                <div className="avatar-scanline" />
              </div>
              <div className="identity-label identity-name">
                <span>AbdulRahman</span>
                <small>also known as Peace</small>
              </div>
              <div className="identity-label identity-role">
                <CircleDot size={13} aria-hidden="true" />
                building with purpose
              </div>
            </motion.aside>
          </motion.div>

          <div className="hero-proof" aria-label="Current roles">
            <span>01</span><p>Founder, Peace Projection</p>
            <span>02</span><p>Founder, OpinionPoll</p>
            <span>03</span><p>Co-founder, VibeLogics</p>
            <div className="proof-line" />
          </div>
        </section>

        <section className="manifesto-section content-section" id="manifesto">
          <div className="manifesto-grid">
            <motion.div
              className="manifesto-mark"
              initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ShieldCheck aria-hidden="true" />
              <span>00 / THE OPERATING SYSTEM</span>
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              “I refuse to be <em>controlled</em> or to lose my mind.”
            </motion.blockquote>
            <div className="manifesto-notes">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                I believe the world is a better place when people are free to think, build, and speak without losing themselves. I try to live by that principle.
              </motion.p>
              <motion.div
                className="verse-card"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12, duration: 0.7 }}
              >
                <span>Qur’an · 93:7</span>
                <p lang="ar" dir="rtl">وَوَجَدَكَ ضَالًّا فَهَدَىٰ</p>
                <small>And He found you lost and guided you.</small>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="work-section content-section" id="work">
          <SectionHeading
            index="01"
            eyebrow="Featured work"
            title="Some of the projects that have shaped my path."
            copy="Not always perfect, but always real, always human, and always built with a reason. The work is not a resume rather a record"
          />
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <FeaturedCard key={project.id} project={project} position={index} />
            ))}
          </div>

          <motion.article
            className="venture-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12%' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="venture-icon"><BriefcaseBusiness aria-hidden="true" /></div>
            <div>
              <span>{venture.eyebrow}</span>
              <h3>{venture.name}</h3>
            </div>
            <p>{venture.description}</p>
            <div className="venture-role">
              <small>MY ROLE</small>
              <strong>{venture.role}</strong>
            </div>
            <ExternalLink href={venture.href!} className="round-link">
              <span className="sr-only">Visit VibeLogics</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </ExternalLink>
          </motion.article>
        </section>

        <section className="lab-section content-section">
          <SectionHeading
            index="02"
            eyebrow="The lab"
            title="A little bit peek into my experiments and side projects."
            copy="A project can be useful even when it does not become a company. The honest status stays attached."
          />
          <div className="lab-grid">
            {labProjects.map((project, index) => (
              <LabCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((group) => (
              <div className="ticker-group" key={group}>
                {['Think', 'Question', 'Be honest', 'Be human', 'Think', 'Question', 'Be honest', 'Be human', 'Think', 'Question', 'Be honest', 'Be human'].map((word, index) => (
                  <Fragment key={`${word}-${index}`}>
                    <span>{word}</span><i />
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="beyond-section content-section" id="beyond">
          <SectionHeading
            index="03"
            eyebrow="Beyond the screen"
            title="I am not the person people mistake me for."
            copy="I just do coding because I like to, but I am not a person who is only behind a screen. I like to meet people, debate ideas, and speak in public. You can invite me too if you have something worth working on."
          />

          <div className="misread-grid">
            <motion.div
              className="misread-quote"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-12%' }}
              transition={{ duration: 0.76 }}
            >
              <span>COMMON MISREADING</span>
              <p>“Quiet. Rude. Probably wants to sit behind a screen all day.”</p>
            </motion.div>
            <motion.div
              className="actual-copy"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-12%' }}
              transition={{ duration: 0.76 }}
            >
              <span>THE ACTUAL PERSON</span>
              <p>
                I like meeting people, debating ideas, speaking in public, and saying what I believe even
                when the person across from me has authority. Directness is not distance.
              </p>
            </motion.div>
          </div>

          <div className="interest-grid">
            {[
              { icon: Mic2, title: 'Debates & speeches', copy: 'I enter rooms to exchange ideas, not just occupy a chair.' },
              { icon: Crown, title: 'Leadership', copy: 'Teams need direction, standards, and someone willing to own the outcome.' },
              { icon: BrainCircuit, title: 'Patterns & learning', copy: 'I learn quickly by noticing the structure beneath the obvious answer.' },
              { icon: BriefcaseBusiness, title: 'Business', copy: 'Ideas become more honest when they meet real operations and responsibility.' },
              { icon: Sparkles, title: 'Creation', copy: 'Video, content, games, and interfaces are different forms of the same instinct.' },
              { icon: Dumbbell, title: 'Physical discipline', copy: 'Running, calisthenics, exercise, and MMA keep ambition attached to a body.' },
            ].map((interest, index) => (
              <motion.article
                key={interest.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.07 }}
              >
                <interest.icon aria-hidden="true" />
                <span>0{index + 1}</span>
                <h3>{interest.title}</h3>
                <p>{interest.copy}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="principles-section content-section">
          <SectionHeading
            index="04"
            eyebrow="Non-negotiables"
            title="A boundary is also a direction."
          />
          <div className="principles-list">
            {[
              {
                number: '01',
                title: 'Faith before feeds.',
                copy: 'I avoid entertainment and work that pull me away from the person my faith asks me to become.',
              },
              {
                number: '02',
                title: 'Purpose before applause.',
                copy: 'I do not need every project to become popular (I dont even want to lol). I need the reason for building it to survive an honest question.',
              },
              {
                number: '03',
                title: 'Become the prayer.',
                copy: 'Everyone wants the right people in their life. But no one wants to be that right person: become the answer to someone’s prayer.',
              },
            ].map((principle, index) => (
              <motion.article
                key={principle.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.62, delay: index * 0.08 }}
              >
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
                <Check aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </section>

        <section className="contact-section content-section" id="contact">
          <div className="contact-shell">
            <div className="contact-intro">
              <span>05 / THE NEXT CONVERSATION</span>
              <h2>Different people arrive here for different reasons.</h2>
              <p>Choose yours. The destination is still a real conversation not a funnel.</p>
            </div>

            <div className="path-tabs" role="tablist" aria-label="Choose how you want to connect">
              {connectionKeys.map((path, index) => (
                <button
                  type="button"
                  role="tab"
                  id={`path-tab-${path}`}
                  aria-selected={connectionPath === path}
                  aria-controls="connection-panel"
                  tabIndex={connectionPath === path ? 0 : -1}
                  key={path}
                  ref={(element) => { tabRefs.current[index] = element }}
                  onClick={() => setConnectionPath(path)}
                  onKeyDown={(event) => moveTab(event, index)}
                >
                  {connectionPaths[path].label}
                </button>
              ))}
            </div>

            <div
              className="path-content"
              id="connection-panel"
              role="tabpanel"
              aria-labelledby={`path-tab-${connectionPath}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={connectionPath}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <span>{selectedConnection.label}</span>
                  <h3>{selectedConnection.title}</h3>
                  <p>{selectedConnection.copy}</p>
                  <a
                    className="contact-button"
                    href={`mailto:abdulrahman.tech@proton.me?subject=${encodeURIComponent(`${selectedConnection.label} — portfolio conversation`)}`}
                    data-cursor="write"
                  >
                    {selectedConnection.cta} <Mail size={18} aria-hidden="true" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="availability-note">
              <i />
              <p><strong>Not Looking for job, BUT looking for meaningful opportunities.</strong> Open to meaningful conversations, collaborations, and ideas I genuinely believe in.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div>
            <span className="footer-kicker">ABDULRAHMAN / PEACE</span>
            <h2>Do good work.<br /><em>Keep your mind.</em></h2>
          </div>
          <div className="footer-links">
            <ExternalLink href="https://github.com/peacelover3"><Github aria-hidden="true" /> GitHub</ExternalLink>
            <ExternalLink href="https://instagram.com/peaceloverr3"><Instagram aria-hidden="true" /> Instagram</ExternalLink>
            <ExternalLink href="https://youtube.com/@peaceloverr3"><Youtube aria-hidden="true" /> YouTube</ExternalLink>
            <ExternalLink href="https://peacelover3.itch.io"><Code2 aria-hidden="true" /> itch.io</ExternalLink>
            <ExternalLink href="https://peaceprojection.netlify.app/"><Code2 aria-hidden="true" /> Peace Projection</ExternalLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Islamabad · Pakistan</span>
          <a href="mailto:abdulrahman.tech@proton.me"><MessageCircle size={14} aria-hidden="true" /> abdulrahman.tech@proton.me</a>
          <span>© {new Date().getFullYear()} · Built without pretending.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
