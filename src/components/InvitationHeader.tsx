import { useEffect, useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'welcome', label: 'Welcome' },
  { id: 'details', label: 'The Day' },
  { id: 'prenup', label: 'Prenup' },
  { id: 'entourage', label: 'Entourage' },
  { id: 'dress-code', label: 'Dress Code' },
  { id: 'venue', label: 'Venue' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'rsvp', label: 'RSVP' },
] as const

type GroupId = (typeof links)[number]['id']

export default function InvitationHeader() {
  const [active, setActive] = useState<GroupId>('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = links
      .map(link => ({
        id: link.id,
        element: document.getElementById(`group-${link.id}`),
      }))
      .filter(
        (item): item is { id: GroupId; element: HTMLElement } =>
          item.element !== null
      )

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!visible) return

        const match = sections.find(item => item.element === visible.target)
        if (match) setActive(match.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] }
    )

    for (const item of sections) observer.observe(item.element)
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-paper/95 text-wine shadow-[0_12px_34px_-30px_rgba(59,20,20,.65)] backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex h-14 items-center justify-between gap-4 md:h-[4.5rem]">

          {/* Logo */}
          <a
            href="#group-home"
            aria-label="Ralph and Janice — back to the top"
            onClick={() => setMenuOpen(false)}
            className="script shrink-0 text-2xl leading-none sm:text-3xl"
          >
            R <span className="text-gold">&amp;</span> J
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Invitation sections"
            className="hidden items-center gap-4 md:flex lg:gap-6"
          >
            {links.map(link => (
              <a
                key={link.id}
                href={`#group-${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`relative py-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  active === link.id
                    ? 'text-wine'
                    : 'text-ink-soft hover:text-wine'
                }`}
              >
                {link.label}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-center bg-gold transition-transform duration-300 ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Wedding Date - Desktop */}
          <span className="hidden shrink-0 font-serif text-[0.68rem] uppercase tracking-[0.34em] text-ink-soft lg:block">
            12 · 28 · 2026
          </span>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(previous => !previous)}
            aria-expanded={menuOpen}
            aria-controls="mobile-invitation-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-wine transition-colors duration-300 hover:bg-wine hover:text-cream md:hidden"
          >
            {menuOpen ? (
              <>
                Close
                <span aria-hidden="true" className="text-sm">×</span>
              </>
            ) : (
              <>
                Menu
                <span aria-hidden="true" className="text-sm">☰</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <nav
            id="mobile-invitation-menu"
            aria-label="Mobile invitation sections"
            className="border-t border-gold/25 py-3 md:hidden"
          >
            <div className="flex flex-col">
              {links.map(link => (
                <a
                  key={link.id}
                  href={`#group-${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between border-b border-gold/15 px-4 py-3.5 font-sans text-[0.68rem] uppercase tracking-[0.22em] transition-colors duration-300 last:border-b-0 ${
                    active === link.id
                      ? 'bg-cream/80 text-wine'
                      : 'text-ink-soft hover:bg-cream/50 hover:text-wine'
                  }`}
                >
                  <span>{link.label}</span>

                  {active === link.id && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-gold"
                    />
                  )}
                </a>
              ))}
            </div>

            <p className="pt-4 text-center font-serif text-[0.65rem] uppercase tracking-[0.3em] text-ink-soft">
              12 · 28 · 2026
            </p>
          </nav>
        )}
      </div>
    </header>
  )
}