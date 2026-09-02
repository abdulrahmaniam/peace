import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const links = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Work', href: '#work' },
  { label: 'Beyond code', href: '#beyond' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const { scrollYProgress } = useScroll()

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Back to top" data-cursor="top">
          <img src="/favicon.jpg" alt="" />
        </a>
        <nav aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className="header-cta"
          href="https://github.com/peacelover3"
          target="_blank"
          rel="noreferrer"
          data-cursor="open"
        >
          GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>
    </>
  )
}
