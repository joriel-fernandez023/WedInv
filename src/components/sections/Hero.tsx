import garden from '../../assets/garden.webp'

export default function Hero() {
  return (
    <section id="group-home" aria-labelledby="hero-title" className="bg-wine">
      <div className="relative isolate">
        <img
          src={garden}
          alt="Ralph and Janice standing together in a garden of palms and flowering shrubs"
          fetchPriority="high"
          className="tint-photo block h-auto w-full"
        />

        <h1 id="hero-title" className="sr-only">
          The wedding of Ralph and Janice — December 28, 2026
        </h1>
      </div>

      <div className="paper px-6 py-8 text-center sm:py-10">
        <p className="eyebrow text-gold">Together with our families</p>

        <p className="script mt-2 text-[clamp(2.5rem,7vw,4.2rem)] leading-none text-wine">
          December 28, 2026
        </p>

        <p className="mt-3 font-serif text-sm uppercase tracking-[0.42em] text-ink-soft">
          Monday · Ten in the morning
        </p>

        <a
          href="#group-welcome"
          className="mx-auto mt-6 inline-flex items-center gap-3 font-sans text-[0.58rem] uppercase tracking-[0.35em] text-ink-soft transition-colors duration-300 hover:text-wine"
        >
          Scroll to begin
          <span aria-hidden="true" className="block h-px w-10 bg-gold" />
        </a>
      </div>
    </section>
  )
}
