import { Fragment } from 'react'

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

const headingClass =
  'font-sans text-[0.62rem] font-medium uppercase tracking-[0.32em] text-gold'

const nameClass =
  'font-serif text-[clamp(1.08rem,1.7vw,1.3rem)] leading-snug text-ink'

// Two lists share a single grid so each name lines up with its counterpart,
// even when one of them wraps onto an extra line on narrow screens.
function NameGrid({
  left,
  right,
  className = '',
}: {
  left: string[]
  right: string[]
  className?: string
}) {
  const rows = Math.max(left.length, right.length)

  return (
    <ul
      className={`grid grid-cols-2 items-center gap-x-6 gap-y-1 text-center sm:gap-x-12 ${className}`}
    >
      {Array.from({ length: rows }, (_, index) => (
        <Fragment key={index}>
          <li className={nameClass}>{left[index] ?? ''}</li>
          <li className={nameClass}>{right[index] ?? ''}</li>
        </Fragment>
      ))}
    </ul>
  )
}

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
          ? 'mt-3 grid grid-cols-2 items-center gap-x-8 gap-y-1'
          : 'mt-3 space-y-1'
      }`}
    >
      {names.map(name => (
        <li key={name} className={nameClass}>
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
      <h3 className={headingClass}>{title}</h3>
      <Names names={names} columns={columns} />
    </div>
  )
}

function RolePair({
  left,
  right,
}: {
  left: { title: string; names: string[] }
  right: { title: string; names: string[] }
}) {
  return (
    <div>
      <div className="grid grid-cols-2 items-center gap-x-6 text-center sm:gap-x-12">
        <h3 className={headingClass}>{left.title}</h3>
        <h3 className={headingClass}>{right.title}</h3>
      </div>
      <NameGrid left={left.names} right={right.names} className="mt-3" />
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

        <div className="mx-auto mt-14 max-w-4xl">
          <RolePair
            left={{
              title: 'Parents of the Groom',
              names: ['Ronestor Flores Sr.', 'Femy Flores'],
            }}
            right={{
              title: 'Parents of the Bride',
              names: ['Marlo Salan', 'Haydee Salan'],
            }}
          />
        </div>

        <div className="mx-auto mt-16 max-w-4xl border-t border-gold/30 pt-12">
          <h3 className={`text-center ${headingClass}`}>Principal Sponsors</h3>

          <NameGrid
            left={principalColumns[0]}
            right={principalColumns[1]}
            className="mt-8"
          />

          {principalTail.length > 0 && (
            <div className="mt-10 flex flex-col items-center">
              <Ornament className="text-gold" />
              <div className="mt-4 w-full">
                <Names names={principalTail} />
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <RolePair
            left={{ title: 'Best Man', names: ['John Mark Occianas'] }}
            right={{ title: 'Maid of Honor', names: ['Lyneth Negosa'] }}
          />
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <RolePair
            left={{
              title: 'Groomsmen',
              names: [
                'Nimar Salan',
                'Adrian Anthony Celis',
                'Jenard Brasileño',
                'Andrie Celis',
                'Niko Salan',
                'Gerard Brasileño Jr.',
              ],
            }}
            right={{
              title: 'Bridesmaids',
              names: [
                'May Salan',
                'Mia Salan',
                'Bella Celiz',
                'Fritz Niña Joy Flores',
                'Marian Varela',
                'Hannah Bea Sanao',
              ],
            }}
          />
        </div>

        <div className="mx-auto mt-16 max-w-4xl border-t border-gold/30 pt-12">
          <h3 className={`text-center ${headingClass}`}>Secondary Sponsors</h3>

          <div className="mt-8 space-y-10">
            <RolePair
              left={{
                title: 'Candle',
                names: ['Gerard Brasileño', 'Angelita Brasileño'],
              }}
              right={{ title: 'Veil', names: ['Norberto Nunay', 'Jeren Nunay'] }}
            />

            <Role title="Cord" names={['Marvin Salan', 'Cecilian Salan']} />

            <RolePair
              left={{
                title: 'Ring Bearer',
                names: ['Christian James Salan'],
              }}
              right={{ title: 'Bible Bearer', names: ['Xylle Fernando'] }}
            />

            <Role title="Coin Bearer" names={['Carlos Jorge Lagansoa']} />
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
