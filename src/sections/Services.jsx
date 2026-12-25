import { ArrowUpRight, Bot, PanelsTopLeft, LayoutDashboard, Globe } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { services } from '../content/portfolio'

const icons = [Globe, PanelsTopLeft, Bot, LayoutDashboard]

export function Services() {
  return (
    <section id="services" className="pt-20">
      <Container>
        <div className="studio-label">Services</div>
        <h2 className="mt-4 mb-9 text-4xl font-semibold tracking-tight sm:text-5xl">What I build.</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, detail }, index) => {
            const Icon = icons[index]
            return (
              <a key={title} href="#contact" className="rounded-3xl border border-line bg-surface p-6 transition hover:border-ink">
                <div className="flex justify-between"><Icon size={30}/><ArrowUpRight size={19}/></div>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </a>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

