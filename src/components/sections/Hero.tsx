
import { useRef, useState } from 'react'
import garden from '../../assets/garden.webp'
import weddingSong from '../../assets/RUELLE - I Get To Love You (Official Music Video).mp3'

export default function Hero() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Unable to play wedding music:', error)
    }
  }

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

        {/* Music Player - Bottom Right Corner */}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          aria-pressed={isPlaying}
          className="
  absolute bottom-4 right-4 z-10
  inline-flex h-9 w-9 items-center justify-center
  rounded-full border border-[#e8dfd1]
  bg-[#f3eee5]/95
  text-[#64252b] shadow-lg backdrop-blur-sm
  transition-all duration-300
  hover:-translate-y-1 hover:bg-[#e8dfd1]
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#64252b]
  sm:bottom-7 sm:right-7 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3
  sm:font-serif sm:text-sm sm:tracking-wide
"
        >
          <span aria-hidden="true" className="grid place-items-center">
            {isPlaying ? (
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
                <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <path d="M8 5.4a.9.9 0 0 1 1.38-.77l10.1 6.6a.9.9 0 0 1 0 1.54l-10.1 6.6A.9.9 0 0 1 8 18.6V5.4Z" />
              </svg>
            )}
          </span>
          <span className="hidden sm:inline">
            {isPlaying ? 'Pause' : 'Play Music'}
          </span>
        </button>

        <audio
          ref={audioRef}
          src={weddingSong}
          loop
          preload="none"
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
        />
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
