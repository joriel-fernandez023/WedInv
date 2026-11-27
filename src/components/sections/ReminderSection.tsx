import type { ReactNode } from 'react'
import SectionHeading from '../SectionHeading'

function ReminderIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto mb-6 size-12 text-gold sm:size-14"
    >
      {children}
    </svg>
  )
}

export default function ReminderSection() {
  return (
    <section
      id="group-reminders"
      aria-label="Gentle reminders"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell">
        <SectionHeading eyebrow="A few kind notes" title="Gentle Reminders" />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <article className="border-t border-gold/40 pt-8 text-center">
            <ReminderIcon>
              <circle cx="24" cy="24" r="21" />
              <rect x="17" y="10" width="14" height="28" rx="2" />
              <path d="M21 13h6 M22 34h4 M9 39l30-30" />
            </ReminderIcon>

            <h3 className="font-serif text-xl text-wine">Unplugged Ceremony</h3>
            <p className="mt-3 text-ink">
              We invite you to be fully present with us. Please keep your
              devices silenced and tucked away until we are pronounced husband
              and wife. We promise to share our professional photos with you
              soon!
            </p>
          </article>

          <article className="border-t border-gold/40 pt-8 text-center">
            <ReminderIcon>
              <path d="M11 32h26c-4-4-5-7-5-14a8 8 0 0 0-16 0c0 7-1 10-5 14Z" />
              <path d="M21 36a3 3 0 0 0 6 0 M10 11l-3 5 M38 11l3 5" />
            </ReminderIcon>

            <h3 className="font-serif text-xl text-wine">Little Ones</h3>
            <p className="mt-3 text-ink">
              As much as we’d love to invite all your children, we can only
              accommodate those involved in the wedding and the children of
              immediate family members.
            </p>
          </article>

          <article className="border-t border-gold/40 pt-8 text-center">
            <ReminderIcon>
              <circle cx="24" cy="24" r="21" />
              <path d="M24 12v12l8 5" />
            </ReminderIcon>

            <h3 className="font-serif text-xl text-wine">Please Arrive Early</h3>
            <p className="mt-3 text-ink">
              The procession will start at exactly{' '}
              <time dateTime="2026-12-28T10:30:00+08:00" className="font-semibold">
                10:30 AM
              </time>
              , so please arrive on time to allow our coordinators to organize
              and brief the entourage and guests.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
