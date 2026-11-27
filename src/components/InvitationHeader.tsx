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
        <div className="flex h-12 items-center justify-between gap-6 md:h-[4.5rem]">
          <a
            href="#group-home"
            aria-label="Ralph and Janice — back to the top"
            className="script shrink-0 text-2xl leading-none sm:text-3xl"
          >
            R <span className="text-gold">&amp;</span> J
          </a>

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

          <span className="hidden shrink-0 font-serif text-[0.68rem] uppercase tracking-[0.34em] text-ink-soft lg:block">
            12 · 28 · 2026
          </span>
        </div>

        <nav
          aria-label="Invitation sections"
          className="flex flex-wrap justify-center gap-1 pb-2.5 md:hidden"
        >
          {links.map(link => (
            <a
              key={link.id}
              href={`#group-${link.id}`}
              aria-current={active === link.id ? 'location' : undefined}
              className={`shrink-0 rounded-full px-2 py-1 font-sans text-[0.55rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                active === link.id
                  ? 'bg-wine text-cream'
                  : 'bg-cream/70 text-ink-soft'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
