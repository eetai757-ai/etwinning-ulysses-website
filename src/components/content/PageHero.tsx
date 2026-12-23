import { motion } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Container } from '../ui/Section'

const ease = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
})

/** Page header whose icon, title and intro appear one after the other. */
export function PageHero({ icon: Icon, title, intro, children }: { icon: LucideIcon; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="wave-pattern border-b border-heading/8 bg-soft/60 py-14 sm:py-18">
      <Container className="max-w-3xl text-center">
        <motion.span {...rise(0.05)} className="inline-flex size-16 items-center justify-center rounded-3xl bg-navy text-sand shadow-soft">
          <Icon className="size-7" aria-hidden />
        </motion.span>
        <motion.h1 {...rise(0.12)} className="mt-6 text-4xl font-semibold text-balance sm:text-5xl">{title}</motion.h1>
        <motion.p {...rise(0.2)} className="mx-auto mt-4 max-w-xl text-lg text-body/70">{intro}</motion.p>
        {children && <motion.div {...rise(0.28)}>{children}</motion.div>}
      </Container>
    </section>
  )
}
