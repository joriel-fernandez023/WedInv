import SectionHeading from '../SectionHeading'

export default function WelcomeSection() {
  return (
    <section
      id="group-welcome"
      aria-label="Welcome"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell-narrow text-center">
        <SectionHeading
          eyebrow="A warm welcome"
          title="Welcome to our Wedding Website"
        />

        <div className="mt-10 space-y-6 text-ink">
          <p className="lede text-ink">
            Welcome to our enchanting wedding website, where love and dreams
            intertwine.
          </p>

          <p>
            Join us, along with our beloved families, as we celebrate our
            profound love and union. Explore the captivating narrative of our
            journey and discover the delightful details of our upcoming
            wedding.
          </p>

          <p>
            Your presence is a cherished gift, and we would be honored to see
            our special day through your eyes.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#rsvp" className="btn">
            RSVP
          </a>
        </div>
      </div>
    </section>
  )
}
