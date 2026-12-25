import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight, Bot, Globe, LayoutDashboard } from 'lucide-react'
import { projects } from '../content/portfolio'

const views = [
  { label: 'Website', icon: Globe, project: projects.find(p => p.image === '/yoursalon.png') },
  { label: 'AI agent', icon: Bot },
  { label: 'System', icon: LayoutDashboard, project: projects.find(p => p.image === '/restaurant.png') },
]

const prompts = [
  ['Pricing', 'Landing pages start at $30 and business websites at $60. What are you planning?'],
  ['Timeline', 'A landing page usually takes 3-5 days. Do you have a launch date in mind?'],
  ['Bookings', 'I can help with a booking system. Which services should customers be able to reserve?'],
]

function AgentPreview() {
  const [choice, setChoice] = useState(0)
  return (
    <div className="flex h-full flex-col justify-between gap-2 p-3 text-xs sm:p-5 sm:text-sm">
      <div className="flex items-center gap-2 font-medium"><Bot size={18}/> Studio assistant &middot; Demo</div>
      <div className="rounded-2xl rounded-bl-sm bg-surface p-3 ring-1 ring-line preview-enter" key={choice} aria-live="polite">
        {prompts[choice][1]}
      </div>
      <div className="flex gap-1">
        {prompts.map(([name], i) => (
          <button key={name} className="preview-option" aria-pressed={choice === i} onClick={() => setChoice(i)}>{name}</button>
        ))}
      </div>
    </div>
  )
}

export function BrowserPreview() {
  const [active, setActive] = useState(0)
  const { project } = views[active]
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="animate-float hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] rounded-[26px] bg-surface p-2 shadow-lift ring-1 ring-line">
        <div className="overflow-hidden rounded-[18px] bg-surface-2 ring-1 ring-line">
          <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-3">
            {[1,2,3].map(n => <span key={n} className="size-2 rounded-full bg-surface-4 ring-1 ring-line"/>)}
            <span className="ml-2 flex-1 truncate rounded-md bg-surface-2 px-3 py-1 font-mono text-[10px] text-muted">
              {project ? new URL(project.demoUrl).hostname : 'tanzilbuilds.xyz / demo'}
            </span>
          </div>
          <div className="preview-enter w-full aspect-video min-h-56 overflow-hidden" key={active}>
            {project ? (
              <a className="group relative block h-full" href={project.demoUrl} target="_blank" rel="noreferrer">
                <img src={project.image} alt={project.title} className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"/>
                <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs text-white">Open demo <ArrowUpRight size={14}/></span>
              </a>
            ) : <AgentPreview/>}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-5 flex w-fit gap-1 rounded-full bg-surface p-1 shadow-soft ring-1 ring-line" role="group" aria-label="Choose a preview">
        {views.map(({label, icon: Icon}, i) => (
          <button key={label} className="preview-option hero-tab relative isolate" aria-pressed={active === i} onClick={() => setActive(i)}>
            {active === i && (
              <motion.span aria-hidden layoutId="hero-tab" className="absolute inset-0 -z-10 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 440, damping: 36 }} />
            )}
            <Icon size={15}/>{label}
          </button>
        ))}
      </div>
    </div>
  )
}
