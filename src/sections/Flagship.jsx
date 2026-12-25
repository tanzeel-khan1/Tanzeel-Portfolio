import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Building2, Users, Star } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { projects } from '../content/portfolio'
import './studio.css'

const features = [
  { label: 'Overview', detail: 'Manage properties, clients and reviews in one real estate workspace.' },
  {
    label: 'Listings', icon: Building2,
    detail: 'Keep property details and availability together as your inventory changes.',
    rows: [['Park View Villa', 'For sale'], ['Lake Road Studio', 'For rent'], ['Hilltop House', 'Sold']],
  },
  {
    label: 'Clients', icon: Users,
    detail: 'Keep track of buyers and sellers, from the first enquiry to the next viewing.',
    rows: [['Ayesha K.', 'Viewing booked'], ['Omar S.', 'New enquiry'], ['Sara M.', 'Follow up']],
  },
  {
    label: 'Reviews', icon: Star,
    detail: 'Collect client reviews on a public profile that prospective buyers can visit.',
    rows: [['Buying a home', '?????'], ['Finding a rental', '?????'], ['Selling a property', '?????']],
  },
]

export function Flagship() {
  const product = projects.find(project => project.flagship)
  const [index, setIndex] = useState(0)
  const { detail, label, rows, icon: Icon } = features[index]
  const section = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const y = useTransform(scrollYProgress, [0, 1], [30, 0])

  return (
    <Container>
      <section id="ravnola" ref={section} className="flagship" aria-labelledby="product-name">
        <div>
          <div className="studio-label">Flagship product</div>
          <h2 id="product-name">{product.title}</h2>
          <p aria-live="polite">{detail}</p>
          <a className="studio-link" href={product.demoUrl} target="_blank" rel="noreferrer">
            Explore {product.title} <ArrowUpRight size={18}/>
          </a>
        </div>
        <motion.div className="min-w-0" style={reduced ? undefined : { scale, y }}>
          <div className="mb-4 flex flex-wrap gap-1" role="group" aria-label="Ravnola features">
            {features.map((feature, i) => (
              <button key={feature.label} className="preview-option" aria-pressed={index === i} onClick={() => setIndex(i)}>
                {feature.label}
              </button>
            ))}
          </div>
          <div className="w-full aspect-video min-h-52 overflow-hidden rounded-2xl bg-black shadow-2xl ring-4 ring-white/15">
            <div key={label} className="preview-enter h-full">
              {rows ? (
                <div className="flex h-full flex-col justify-evenly bg-neutral-950 px-4 text-xs sm:px-7 sm:text-sm">
                  <div className="flex items-center gap-2 font-medium">
                    <Icon size={18}/>{label}<span className="ml-auto text-xs text-neutral-400">Sample data</span>
                  </div>
                  {rows.map(([name, status]) => (
                    <div key={name} className="flex items-center justify-between border-t border-white/15 pt-3">
                      {name}<span className="text-neutral-300">{status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <a href={product.demoUrl} target="_blank" rel="noreferrer">
                  <img className="size-full object-contain" src={product.image} alt="Open Ravnola real estate workspace"/>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </section>
    </Container>
  )
}
