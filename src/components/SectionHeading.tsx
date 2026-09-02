import { motion } from 'framer-motion'

type Props = {
  index: string
  eyebrow: string
  title: string
  copy?: string
}

export function SectionHeading({ index, eyebrow, title, copy }: Props) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12%' }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="section-kicker"><span>{index}</span>{eyebrow}</div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  )
}
