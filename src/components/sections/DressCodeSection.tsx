import woman from '../../assets/W-removebg-preview.png'
import man from '../../assets/M-removebg-preview.png'
import couple from '../../assets/C-removebg-preview.png'
import SectionHeading from '../SectionHeading'

const palette = [
  ['Champagne', '#f2e7c9'],
  ['Soft gold', '#f5dcaa'],
  ['Burgundy', '#77162d'],
  ['Dark wine', '#500d18'],
  ['Deep wine', '#38020d'],
]

export default function DressCodeSection() {
  return (
    <section
      id="group-dress-code"
      aria-label="Dress code"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell">
        <SectionHeading eyebrow="What to wear" title="Dress Code" />

        <p className="lede mx-auto mt-8 max-w-2xl text-center text-ink">
          We’re so excited to see everyone all dressed up! To help us create
          the beautiful, cinematic look we’ve been dreaming of, we’d love for
          you to join us in our wedding theme.
        </p>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          <article className="border border-gold/30 bg-cream/60 px-6 py-9 text-center">
            <h3 className="script text-4xl text-wine">Ninong</h3>
            <p className="mt-3 text-ink">
              We’d love to see you in formal attire.
            </p>
          </article>

          <article className="border border-gold/30 bg-cream/60 px-6 py-9 text-center">
            <h3 className="script text-4xl text-wine">Ninang</h3>
            <p className="mt-3 text-ink">
              We invite you to wear a formal gown in any shade from our color
              palette, whether you feel like a soft glow in gold or a bold
              moment in deep wine.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-16 max-w-3xl text-center">
          <p className="eyebrow text-gold">Our palette</p>

          <ul
            aria-label="Wedding color palette"
            className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-6 sm:gap-x-10"
          >
            {palette.map(([name, color]) => (
              <li key={name} className="text-center">
                <span
                  className="mx-auto block size-16 rounded-full ring-1 ring-gold/40 ring-offset-4 ring-offset-paper sm:size-20"
                  style={{ backgroundColor: color }}
                />
                <span className="mt-3 block font-sans text-[0.58rem] uppercase tracking-[0.22em] text-ink-soft">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-14 flex max-w-md items-end justify-center mix-blend-multiply">
          <img
            src={woman}
            alt="Woman wearing a burgundy formal gown"
            loading="lazy"
            className="relative z-10 -mr-[3%] w-[29%] object-contain"
          />
          <img
            src={man}
            alt="Man wearing a cream formal barong"
            loading="lazy"
            className="relative z-20 -mr-[2%] w-[24%] object-contain"
          />
          <img
            src={couple}
            alt="Couple wearing wedding formal attire"
            loading="lazy"
            className="relative z-10 w-[44%] object-contain"
          />
        </div>

        <div className="mx-auto mt-14 max-w-2xl border-t border-gold/30 pt-10 text-center">
          <h3 className="script text-4xl text-wine">A Little Favor</h3>
          <p className="mt-4 text-ink">
            To keep our photos looking cohesive and extra special, we kindly
            ask that you stick to the shades in our palette and save the white,
            off-white, and solid black tones for the wedding party. We can’t
            wait to see you all looking your best!
          </p>
        </div>
      </div>
    </section>
  )
}
