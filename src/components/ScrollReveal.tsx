import { useLayoutEffect, useRef, type ReactNode } from 'react'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
}

/**
 * Fades content in as it enters the viewport. Classes are attached with a
 * layout effect so the browser paints the hidden state before revealing it.
 * Without JavaScript the content simply stays visible.
 */
export default function ScrollReveal({
  children,
  className = '',
}: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const marked = Array.from(
      root.querySelectorAll<HTMLElement>('[data-reveal]')
    )

    const targets =
      marked.length > 0
        ? marked
        : Array.from(root.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement
          )

    if (targets.length === 0) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    targets.forEach((target, index) => {
      target.classList.add('reveal')
      target.style.transitionDelay = `${Math.min(index, 5) * 80}ms`
    })

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          const target = entry.target as HTMLElement
          target.classList.add('is-visible')
          target.style.transitionDelay = ''
          observer.unobserve(target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    for (const target of targets) observer.observe(target)

    return () => {
      observer.disconnect()

      for (const target of targets) {
        target.classList.remove('reveal', 'is-visible')
        target.style.transitionDelay = ''
      }
    }
  }, [])

  return (
    <div ref={rootRef} className={`contents ${className}`}>
      {children}
    </div>
  )
}
