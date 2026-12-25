import { useEffect, useMemo, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '../lib/cn'
import { profile } from '../content/portfolio'
import { Button } from './ui/Button'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

export function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const links = useMemo(
    () => [
      { label: 'Ravnola', href: '#ravnola' },
      { label: 'Work', href: '#projects' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
    ],
    [],
  )

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-4">
        <div
          className={cn(
            'flex h-16 items-center justify-between rounded-full pl-5 pr-3 pointer-events-auto nav-glass transition-all duration-300 sm:h-[72px] sm:pl-7 sm:pr-3.5',
            scrolled
              ? 'bg-page/70'
              : 'bg-surface/50',
          )}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={profile.name}
            className="group flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-80"
          >
            <Logo className="w-24 sm:w-28 transition-transform duration-300 group-hover:scale-[1.04]" />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-2.5 py-2 text-sm font-medium text-muted lg:px-4 transition-colors duration-200 hover:bg-surface-3 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle className="rounded-full!" />
            <Button href="#contact" variant="primary">
              Start a Project
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle className="rounded-full!" />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-3 text-ink ring-1 ring-line transition duration-300 hover:bg-surface-4 active:scale-95"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="mx-auto w-full max-w-6xl px-3 sm:px-4 md:hidden">
          <div className="pointer-events-auto mt-2 rounded-3xl nav-glass bg-page/80 p-3">
            <div className="grid gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-2.5 text-sm text-muted ring-1 ring-transparent transition duration-200 hover:bg-surface-3 hover:text-ink hover:ring-line"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <Button
                href="#contact"
                variant="primary"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Start a Project
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
