import entouragePic from '../../assets/EntouragePic.jpg'
import Ornament from '../Ornament'
import SectionHeading from '../SectionHeading'

const principalSponsors = [
  [
    'Benjamin Villa',
    'Angel Orcemeña',
    'Norbing Delos Reyes',
    'Rey Espayos',
    'Ely Andresio',
    'Nicolas Salan',
    'Danilo Salan',
    'Tiburcio Barrios',
    'Ramonito Linco',
    'Ananias Danoog',
  ],
  [
    'Marites Quesada',
    'Maria Fermina Bernesto',
    'Ms. Analiza Lucero',
    'Rosaliy Fartisana',
    'Mae Valente',
    'Lea Sanao',
    'Pelagia Villeta',
    'Robemie Limsiaco',
    'Verma Joguilon',
    'Jeneve Binaloga',
    'Lucia Garcia',
    'Rowena Parcia',
    'Marivic Delos Reyes',
    'Sandra Lucatin',
    'Crisaneth Duran',
    'Lezel Ruiz',
    'Regita Vergara',
    'Sherly Cayetano'
  ],
]

// The principal sponsors are shown in two even columns. Any names beyond the
// shorter column continue in a centred block underneath.
const principalColumnCount = principalSponsors[0].length
const principalColumns = principalSponsors.map(names =>
  names.slice(0, principalColumnCount),
)
const principalTail = principalSponsors[1].slice(principalColumnCount)

function Names({
  names,
  columns = 1,
}: {
  names: string[]
  columns?: 1 | 2
}) {
  return (
    <ul
      className={`text-center ${
        columns === 2
          ? 'mt-3 grid grid-cols-2 gap-x-8 gap-y-1'
          : 'mt-3 space-y-1'
      }`}
    >
      {names.map(name => (
        <li
          key={name}
          className="font-serif text-[clamp(1.08rem,1.7vw,1.3rem)] leading-snug text-ink"
        >
          {name}
        </li>
      ))}
    </ul>
  )
}

function Role({
  title,
  names,
  columns,
}: {
  title: string
  names: string[]
  columns?: 1 | 2
}) {
  return (
    <div className="text-center">
      <h3 className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.32em] text-gold">
        {title}
      </h3>
      <Names names={names} columns={columns} />
    </div>
  )
}

export default function EntourageSection() {
  return (
    <section
      id="group-entourage"
      aria-label="Our entourage"
      className="section scroll-mt-32 md:scroll-mt-24"
    >
      <div className="shell">
        <SectionHeading eyebrow="The people we love" title="Entourage" />

        <figure className="mx-auto mt-12 max-w-4xl">
          <div className="frame">
            <img
              src={entouragePic}
              alt="Ralph and Janice photographed on the open road"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover object-[78%_center]"
            />
          </div>
          <figcaption className="mt-4 text-center font-serif italic text-ink-soft">
            Together with the people who have shaped our story.
          </figcaption>
        </figure>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-12">
          <Role
            title="Parents of the Groom"
            names={['Ronestor Flores Sr.', 'Femy Flores']}
          />
          <Role
            title="Parents of the Bride"
            names={['Marlo Salan', 'Haydee Salan']}
          />
        </div>

        <div className="mx-auto mt-16 max-w-4xl border-t border-gold/30 pt-12">
          <h3 className="text-center font-sans text-[0.62rem] font-medium uppercase tracking-[0.32em] text-gold">
            Principal Sponsors
          </h3>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-12">
            {principalColumns.map(names => (
              <Names key={names[0]} names={names} />
            ))}
          </div>

          {principalTail.length > 0 && (
            <div className="mt-10 flex flex-col items-center">
              <Ornament className="text-gold" />
              <div className="mt-4 w-full">
                <Names names={principalTail} />
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-12">
          <Role title="Best Man" names={['John Mark Occianas']} />
          <Role title="Maid of Honor" names={['Lyneth Negosa']} />
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-12">
          <Role
            title="Groomsmen"
            names={[
              'Nimar Salan',
              'Adrian Anthony Celis',
              'Jenard Brasileño',
              'Andrie Celis',
              'Niko Salan',
              'Gerard Brasileño Jr.',
            ]}
          />
          <Role
            title="Bridesmaids"
            names={[
              'May Salan',
              'Mia Salan',
              'Bella Celiz',
              'Fritz Niña Joy Flores',
              'Marian Varela',
              'Hannah Bea Sanao',
            ]}
          />
        </div>

        <div className="mx-auto mt-16 max-w-4xl border-t border-gold/30 pt-12">
          <h3 className="text-center font-sans text-[0.62rem] font-medium uppercase tracking-[0.32em] text-gold">
            Secondary Sponsors
          </h3>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-12">
            <Role
              title="Candle"
              names={['Gerard Brasileño', 'Angelita Brasileño']}
            />
            <Role title="Veil" names={['Norberto Nunay', 'Jeren Nunay']} />
            <div className="col-span-2">
              <Role title="Cord" names={['Marvin Salan', 'Cecilian Salan']} />
            </div>
            <Role
              title="Ring Bearer"
              names={['Christian James Salan']}
            />
            <Role title="Bible Bearer" names={['Xylle Fernando']} />
            <div className="col-span-2">
              <Role
                title="Coin Bearer"
                names={['Carlos Jorge Lagansoa']}
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl border-t border-gold/30 pt-12">
          <Role
            title="Flower Girls"
            names={[
              'Arriana Jane Salan',
              'Taiyla Guillermo',
              'Zia Faith Salan',
              'Stiana Tabia',
            ]}
            columns={2}
          />
        </div>
      </div>
    </section>
  )
}
