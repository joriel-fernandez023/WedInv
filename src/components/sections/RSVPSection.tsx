
const rsvpUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSegwPDboEgOawim4KoGdxtlSypQquONIYQAZKoFt2WLrDIoTQ/viewform?usp=sharing&ouid=107485882207941034467'

export default function RSVPSection() {
  return (
    <section
      id="group-rsvp"
      aria-labelledby="rsvp-title"
      className="inv-section w-full"
    >
      <div className="mx-auto flex w-full flex-col items-center px-6 py-14 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">

        <h2
          id="rsvp-title"
          className="inv-heading w-full text-center text-[clamp(2.7rem,6vw,5.5rem)]"
        >
          RSVP
        </h2>

        <p className="inv-copy mt-5 w-full max-w-3xl text-center font-bold">
          We can’t wait to celebrate with you!
        </p>

        <div className="mx-auto my-8 w-full max-w-3xl space-y-6 text-center">
          <p className="inv-copy">
            To help us prepare your seat and plate, please let us know if you
            can join us by{' '}
            <time dateTime="2026-12-28" className="font-semibold">
              December 28, 2026
            </time>.
          </p>

          <p className="inv-copy">
            To keep our celebration cozy and personal, we are only able to
            accommodate the guests named on your invitation.
          </p>

          <p className="inv-copy">
            We truly appreciate your understanding and can’t wait to share
            this special day with you!
          </p>
        </div>

        <a
          href={rsvpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
  mt-3 inline-flex min-h-14 min-w-60
  items-center justify-center rounded-full
  bg-[#64252b] px-12 py-4
  font-serif text-xl tracking-wide text-white
  transition-all duration-300
  hover:-translate-y-1 hover:bg-[#80444f]
  focus-visible:outline-2 focus-visible:outline-offset-4
  focus-visible:outline-[#64252b]
"
        >
          RSVP Now
          <span className="sr-only">
            {' '}via Google Forms (opens in a new tab)
          </span>
        </a>

      </div>
    </section>
  )
}
