import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import photo01 from '../../assets/1.jpg'
import photo02 from '../../assets/2.jpg'
import photo03 from '../../assets/3.jpg'
import photo04 from '../../assets/4.jpg'
import photo05 from '../../assets/5.jpg'
import photo06 from '../../assets/6.jpg'
import photo07 from '../../assets/7.jpg'
import photo08 from '../../assets/8.jpg'
import photo09 from '../../assets/9.jpg'
import photo10 from '../../assets/10.jpg'
import photo11 from '../../assets/11.jpg'
import photo12 from '../../assets/12.jpg'
import photo13 from '../../assets/13.jpg'
import photo14 from '../../assets/14.jpg'
import photo15 from '../../assets/15.jpg'

const photos = [
  {
    src: photo01,
    alt: 'Ralph and Janice running hand in hand along a forest road in matching white shirts',
    caption: 'On the forest road',
  },
  {
    src: photo02,
    alt: 'A close portrait of Ralph and Janice embracing in burgundy formalwear',
    caption: 'Burgundy portraits',
  },
  {
    src: photo03,
    alt: 'Ralph and Janice standing together on a garden path in burgundy formalwear',
    caption: 'In the garden',
  },
  {
    src: photo04,
    alt: 'The couple standing small beneath tall pine trees',
    caption: 'Beneath the pines',
  },
  {
    src: photo05,
    alt: 'Ralph and Janice walking hand in hand along a garden path',
    caption: 'Hand in hand',
  },
  {
    src: photo06,
    alt: 'The couple facing each other among the pine trees in burgundy',
    caption: 'A quiet moment',
  },
  {
    src: photo07,
    alt: 'A second portrait of the couple facing each other beneath the pines',
    caption: 'Among the pines',
  },
  {
    src: photo08,
    alt: 'Ralph and Janice walking hand in hand through a tall pine grove',
    caption: 'Through the grove',
  },
  {
    src: photo09,
    alt: 'The couple standing on a terraced garden path surrounded by red and gold foliage',
    caption: 'The terraced garden',
  },
  {
    src: photo10,
    alt: 'Ralph and Janice sitting together on the grass in a garden',
    caption: 'On the grass',
  },
  {
    src: photo11,
    alt: 'The couple walking hand in hand through a tropical garden in soft blue formalwear',
    caption: 'Something blue',
  },
  {
    src: photo12,
    alt: 'A wide view of the couple on a garden path bordered by palms and flowers',
    caption: 'Garden paths',
  },
  {
    src: photo13,
    alt: 'A full-length portrait of the couple standing by a wooden fence',
    caption: 'By the fence',
  },
  {
    src: photo14,
    alt: 'Ralph and Janice sitting on a wooden fence railing in matching white shirts',
    caption: 'A rest by the fence',
  },
  {
    src: photo15,
    alt: 'The couple running hand in hand down a tree-lined road',
    caption: 'The road home',
  },
]

type GalleryRow =
  | { type: 'pair'; items: [number, number]; ratio: string }
  | { type: 'full'; item: number; ratio: string }

// Alternating two-up rows and wide single frames, following the reference's
// editorial rhythm. Every photo fills its frame edge to edge (object-cover),
// so no image leaves empty space inside its mat.
const rows: GalleryRow[] = [
  // First photograph: 1.jpg
  { type: 'full', item: 0, ratio: '3 / 2' },

  // Editorial alternating layout
  { type: 'pair', items: [1, 12], ratio: '2 / 3' },
  { type: 'full', item: 2, ratio: '3 / 2' },
  { type: 'full', item: 3, ratio: '3 / 2' },
  { type: 'pair', items: [5, 6], ratio: '3 / 2' },
  { type: 'full', item: 4, ratio: '3 / 2' },
  { type: 'pair', items: [9, 10], ratio: '3 / 2' },
  { type: 'full', item: 7, ratio: '3 / 2' },
  { type: 'full', item: 8, ratio: '3 / 2' },
  { type: 'pair', items: [13, 14], ratio: '3 / 4' },
  { type: 'full', item: 11, ratio: '3 / 2' },
]

export default function WeddingGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // The reference drifts each photograph inside its frame and lets the
  // translucent backdrop move more slowly as the page scrolls.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const frames = Array.from(
      section.querySelectorAll<HTMLElement>('[data-parallax]')
    )
    const backdrop = section.querySelector<HTMLElement>('[data-parallax-bg]')

    let frame = 0

    const update = () => {
      frame = 0
      const viewport = window.innerHeight

      for (const clip of frames) {
        const image = clip.querySelector<HTMLImageElement>('img')
        if (!image) continue

        const rect = clip.getBoundingClientRect()
        if (rect.bottom < -160 || rect.top > viewport + 160) continue

        const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport
        // Keep the drift inside the scaled image so a frame can never expose
        // its edge, however small the frame is.
        const limit = rect.height * 0.055
        const shift = Math.max(-limit, Math.min(limit, offset * -limit))
        image.style.setProperty('--py', `${shift.toFixed(2)}px`)
      }

      if (backdrop) {
        const rect = section.getBoundingClientRect()
        const travel = Math.max(1, rect.height - viewport)
        const progress = Math.max(0, Math.min(1, -rect.top / travel))
        backdrop.style.setProperty(
          '--bg-y',
          `${(-46 + progress * 92).toFixed(2)}px`
        )
      }
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  useEffect(() => {
    if (openIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenIndex(null)
        return
      }

      if (event.key === 'ArrowRight') {
        setOpenIndex(index =>
          index === null ? index : (index + 1) % photos.length
        )
      }

      if (event.key === 'ArrowLeft') {
        setOpenIndex(index =>
          index === null ? index : (index - 1 + photos.length) % photos.length
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openIndex])

  const active = openIndex === null ? null : photos[openIndex]

  const renderPhoto = (index: number, ratio: string) => {
    const photo = photos[index]

    return (
      <button
        key={photo.src}
        type="button"
        onClick={() => setOpenIndex(index)}
        aria-label={`Open photo ${index + 1} of ${photos.length}: ${photo.caption}`}
        data-reveal
        className="frame group block w-full cursor-zoom-in"
      >
        <div
          data-parallax
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: ratio }}
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              style={{
                transform: 'scale(1.14) translate3d(0, var(--py, 0px), 0)',
                willChange: 'transform',
              }}
            />
          </div>
        </div>
      </button>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="group-prenup"
      aria-label="Prenup photos"
      className="relative isolate scroll-mt-32 md:scroll-mt-24"
    >
      {/* Title band: a dark photograph with the script title, as in the reference. */}
      <div className="relative h-[clamp(10rem,22vw,16rem)] w-full overflow-hidden">
        <img
          src={photos[3].src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-105 object-cover object-[50%_42%]"
        />
        <div className="absolute inset-0 bg-wine/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="eyebrow text-gold-light">Our Prenup</p>
          <h2 className="script mt-3 text-[clamp(2.6rem,7vw,5.2rem)] leading-none text-cream">
            Prenup Photos
          </h2>
        </div>
      </div>

      {/* Framed photographs over a translucent, slowly drifting backdrop. */}
      <div className="relative -mt-14 sm:-mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
        >
          <div className="sticky top-0 h-svh w-full overflow-hidden">
            <img
              data-parallax-bg
              src={photos[11].src}
              alt=""
              className="h-full w-full object-cover opacity-[0.34] blur-[2px]"
              style={{
                transform: 'scale(1.16) translate3d(0, var(--bg-y, 0px), 0)',
                willChange: 'transform',
              }}
            />
            <div className="absolute inset-0 bg-paper/30" />
            <div className="absolute inset-0 bg-linear-to-b from-paper via-transparent to-paper" />
          </div>
        </div>

        <div className="shell pb-20 pt-14 sm:pb-28 sm:pt-20">
          <div className="mx-auto max-w-5xl space-y-5 sm:space-y-8">
            {rows.map(row =>
              row.type === 'pair' ? (
                <div
                  key={row.items.join('-')}
                  className="prenup-pair mx-auto grid max-w-2xl grid-cols-2"
                >
                  {row.items.map((index, position) => (
                    <div
                      key={photos[index].src}
                      className={`prenup-pair-item prenup-pair-item-${position + 1}`}
                    >
                      {renderPhoto(index, row.ratio)}
                    </div>
                  ))}
                </div>
              ) : (
                <div key={row.item} className="mx-auto max-w-4xl">
                  {renderPhoto(row.item, row.ratio)}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {active &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Prenup photo viewer"
            className="fixed inset-0 z-[70] flex flex-col bg-wine/95 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between px-5 py-4 text-cream">
              <span className="eyebrow text-gold-light">
                {(openIndex ?? 0) + 1} / {photos.length}
              </span>

              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenIndex(null)}
                className="rounded-full border border-cream/30 px-5 py-2 font-sans text-[0.65rem] uppercase tracking-[0.28em] text-cream transition-colors hover:bg-cream/10"
              >
                Close
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center gap-2 px-2 pb-6 sm:gap-6 sm:px-6">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setOpenIndex(index =>
                    index === null
                      ? index
                      : (index - 1 + photos.length) % photos.length
                  )
                }
                className="shrink-0 p-3 font-serif text-4xl text-cream/80 transition-colors hover:text-cream"
              >
                ‹
              </button>

              <figure className="frame max-w-5xl">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="max-h-[72svh] w-auto max-w-full object-contain"
                />
                <figcaption className="px-3 py-2 text-center font-serif text-sm italic text-ink-soft">
                  {active.caption}
                </figcaption>
              </figure>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setOpenIndex(index =>
                    index === null ? index : (index + 1) % photos.length
                  )
                }
                className="shrink-0 p-3 font-serif text-4xl text-cream/80 transition-colors hover:text-cream"
              >
                ›
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
