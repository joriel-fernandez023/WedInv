import Ornament from './Ornament'

export default function Footer() {
  return (
    <footer className="paper-dark px-6 py-16 text-center text-cream">
      <p className="script text-[clamp(2.6rem,7vw,4.5rem)] leading-none">
        Ralph &amp; Janice
      </p>

      <Ornament className="mt-5 text-gold-light" />

      <p className="eyebrow mt-6 text-gold-light">
        December 28, 2026 · Negros Occidental
      </p>

      <p className="mt-8 font-serif text-sm italic text-cream/60">
        With love, and with grateful hearts.
      </p>
    </footer>
  )
}
