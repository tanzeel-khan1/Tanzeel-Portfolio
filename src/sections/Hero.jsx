import { BrowserPreview } from '../components/BrowserPreview'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { profile } from '../content/portfolio'
import { fadeUp, stagger } from '../lib/motion'
import { useMedia } from '../lib/useMedia'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'

const highlights = ['Premium Websites', 'Custom Systems', 'Client-focused', 'Fast Delivery']

export function Hero() {
  const reduceMotion = useMedia('(prefers-reduced-motion: reduce)')

  return (
    <section id="top" className="relative overflow-hidden pt-[76px] sm:pt-[88px]">
      {!reduceMotion && (
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-surface-2 via-page to-page" />
          <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_55%_at_50%_0%,black,transparent)]" />
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-glow blur-3xl" />
          <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-glow blur-3xl" />
        </div>
      )}

      <Container className="relative pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted shadow-soft ring-1 ring-line">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
                </span>
                Now booking new projects
              </span>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 space-y-5">
              <h1 className="text-gradient max-w-xl text-balance text-[2.1rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl sm:leading-[1.06] lg:text-6xl lg:leading-[1.04]">
                {profile.headline}
              </h1>
              <p className="text-balance font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted sm:text-sm">
                {profile.title}
              </p>
              <p className="mx-auto max-w-xl text-pretty text-sm leading-6 text-muted sm:text-base sm:leading-7 lg:mx-0">
                {profile.intro}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button href="#projects" variant="primary" className="w-full sm:w-auto">
                See My Work <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="ghost" className="w-full sm:w-auto">
                Start a Project
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {highlights.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium text-muted ring-1 ring-line transition hover:bg-surface-3 hover:text-ink hover:ring-line-strong"
                >
                  <Check className="h-3.5 w-3.5 text-ink" />
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
            className="relative min-w-0 lg:self-start lg:mt-14"
          >
            <div
              aria-hidden
              className="absolute inset-x-8 top-10 bottom-10 rounded-full bg-glow blur-3xl"
            />
            <BrowserPreview />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
