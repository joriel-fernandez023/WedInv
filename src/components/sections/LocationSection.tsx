import parishChurch from '../../assets/parishchurch.jpg'
import functionHall from '../../assets/functionhall.jpg'
import SectionHeading from '../SectionHeading'

const venues = [
  {
    role: 'Ceremony',
    name: 'Our Lady of Snows Parish Church',
    address: 'Barangay 1, Himamaylan City',
    time: '10:00 AM',
    dateTime: '2026-12-28T10:00:00+08:00',
    image: parishChurch,
    alt: 'Front entrance and bell tower of Our Lady of Snows Parish Church',
  },
  {
    role: 'Reception',
    name: 'BIMEC Function Hall',
    address: 'Sto. Rosario St., Brgy. Sto. Rosario, Binalbagan',
    time: '12:00 PM',
    dateTime: '2026-12-28T12:00:00+08:00',
    image: functionHall,
    alt: 'Poolside exterior of BIMEC Function Hall',
  },
]

function directionsUrl(venue: (typeof venues)[number]) {
  const destination = `${venue.name}, ${venue.address}, Negros Occidental, Philippines`
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}

export default function LocationSection() {
  return (
    <section
      id="group-venue"
      aria-label="Ceremony and reception venues"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Where to find us"
          title="Ceremony & Reception"
        />

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {venues.map(venue => (
            <article key={venue.role} className="text-center">
              <div className="frame">
                <img
                  src={venue.image}
                  alt={venue.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <p className="eyebrow mt-7 text-gold">{venue.role}</p>

              <h3 className="mt-3 font-serif text-2xl leading-tight text-wine sm:text-3xl">
                {venue.name}
              </h3>

              <p className="mt-2 text-ink">{venue.address}</p>

              <time
                dateTime={venue.dateTime}
                className="mt-1 block font-serif italic text-ink"
              >
                {venue.time}
              </time>

              <a
                href={directionsUrl(venue)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get directions to ${venue.name}`}
                className="btn btn-ghost mt-6"
              >
                Directions
              </a>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center font-serif text-base italic text-ink-soft">
          Directions open in Google Maps.
        </p>
      </div>
    </section>
  )
}
