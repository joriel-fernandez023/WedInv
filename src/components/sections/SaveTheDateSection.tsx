import { useEffect, useState } from 'react'
import SectionHeading from '../SectionHeading'

const ceremonyTime = Date.parse('2026-12-28T10:00:00+08:00')
const units = ['Days', 'Hours', 'Minutes', 'Seconds']

function Countdown() {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const total = Math.max(0, Math.floor((ceremonyTime - now) / 1000))
  const values = [
    Math.floor(total / 86400),
    Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60,
    total % 60,
  ]

  return (
    <div
      role="timer"
      aria-label="Countdown to the wedding"
      className="mx-auto mt-12 max-w-2xl"
    >
      <p className="eyebrow text-gold">Counting down</p>

      <div className="countdown mt-5">
        {units.map((unit, index) => (
          <div
            key={unit}
            className={`px-1 sm:px-2 ${
              index < units.length - 1 ? 'border-r border-gold/30' : ''
            }`}
          >
            <span className="countdown-value block">
              {index === 0 ? values[index] : String(values[index]).padStart(2, '0')}
            </span>
            <span className="mt-2 block font-sans text-[0.5rem] uppercase tracking-[0.24em] text-ink-soft sm:text-[0.65rem]">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SaveTheDateSection() {
  return (
    <section
      id="group-details"
      aria-label="Save the date"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell text-center">
        <SectionHeading eyebrow="Save the date" title="The Day We Say I Do" />

        <p className="lede mx-auto mt-8 max-w-xl text-ink">
          Join us in the celebration of our marriage.
        </p>

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="eyebrow text-gold">December</p>

          <div className="mt-5 flex items-center justify-center gap-5 sm:gap-8">
            <span
              aria-hidden="true"
              className="hairline hidden w-24 sm:block"
            />

            <div className="text-center">
              <p className="font-serif text-base uppercase tracking-[0.4em] text-ink-soft sm:text-lg">
                Monday
              </p>
              <p className="font-serif text-[clamp(4.5rem,14vw,8rem)] leading-[0.9] text-wine">
                28
              </p>
              <p className="font-serif text-base uppercase tracking-[0.3em] text-ink-soft sm:text-lg">
                10:00 AM
              </p>
            </div>

            <span
              aria-hidden="true"
              className="hairline hidden w-24 sm:block"
            />
          </div>

          <p className="mt-4 font-serif text-xl tracking-[0.55em] text-wine">
            2026
          </p>
        </div>

        <Countdown />

        <p className="mt-10 font-serif text-lg italic text-ink-soft">
          The ceremony begins at ten o’clock in the morning.
        </p>

        <div className="mt-8 flex justify-center">
          <a href="#group-rsvp" className="btn btn-ghost">
            Reserve your seat
          </a>
        </div>
      </div>
    </section>
  )
}
