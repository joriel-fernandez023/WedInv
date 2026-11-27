import closingPhoto from '../../assets/6.jpg'
import SectionHeading from '../SectionHeading'

export default function WithLoveSection() {
  return (
    <section
      aria-label="A message from Ralph and Janice"
      className="relative isolate overflow-hidden px-6 py-24 text-center text-cream sm:py-32"
    >
      <img
        src={closingPhoto}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="tint-photo absolute inset-0 -z-20 size-full object-cover object-[center_35%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-wine/82" />

      <div className="shell-narrow">
        <SectionHeading tone="cream" eyebrow="A final word" title="With Love" />

        <p className="mt-8 text-lg text-cream/90">
          Each of you has played an invaluable role in our journey, from the
          quiet moments spent dreaming of our future to the seasons that taught
          us the true meaning of support.
        </p>

        <p className="mt-5 text-lg text-cream/90">
          This day is as much a celebration of you as it is of us. We would not
          be who we are today without your unwavering love and friendship. We
          look forward to having our dearest family and friends gathered
          together as we begin our forever. Thank you for being a cherished part
          of our story.
        </p>

        <p className="mt-10 font-serif text-lg italic text-cream/85">
          We cannot wait to celebrate with you.
        </p>

        <p className="script mt-4 text-[clamp(2.8rem,7vw,4.6rem)] leading-none">
          Ralph &amp; Janice
        </p>
      </div>
    </section>
  )
}
