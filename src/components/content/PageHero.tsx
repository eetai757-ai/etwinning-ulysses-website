import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Container } from '../ui/Section'

export function PageHero({ icon: Icon, title, intro, children }: { icon: LucideIcon; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="wave-pattern border-b border-navy/8 bg-sand-light/60 py-14 sm:py-18">
      <Container className="max-w-3xl text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-3xl bg-navy text-sand shadow-soft">
          <Icon className="size-7" aria-hidden />
        </span>
        <h1 className="mt-6 text-4xl font-semibold text-balance sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink/70">{intro}</p>
        {children}
      </Container>
    </section>
  )
}
