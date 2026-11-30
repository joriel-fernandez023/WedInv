import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import { useRef, useState } from 'react'

import cover from '../../assets/Cover.jpg'
import weddingSong from '../../assets/RUELLE - I Get To Love You (Official Music Video).mp3'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const coverVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25, delayChildren: 0.85 },
  },
}

const nameVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.3, ease: EASE },
  },
}

const dateVariants: Variants = {
  hidden: { opacity: 0, y: 16, letterSpacing: '0.4em' },
  show: {
    opacity: 1,
    y: 0,
    letterSpacing: '0.13em',
    transition: { duration: 1.1, ease: EASE },
  },
}

export default function Hero() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const reduceMotion = useReducedMotion()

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
    <section id="group-home" aria-labelledby="hero-title" className="bg-burgundy">
      <div className="p-[clamp(0.7rem,2.4vw,3.4rem)]">
        <div className="@container relative isolate overflow-hidden">
          <motion.div
            className="overflow-hidden"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 1.04, clipPath: 'inset(0 0 100% 0)' }
            }
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <img
              src={cover}
              alt="Ralph and Janice holding hands on an open road, a red car parked beside them"
              fetchPriority="high"
              className="tint-photo block h-auto w-full"
            />
          </motion.div>

          <h1 id="hero-title" className="sr-only">
            The wedding of Ralph and Janice — December 28, 2026
          </h1>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[5.5%] flex flex-col items-center px-[2%] text-center"
            variants={reduceMotion ? undefined : coverVariants}
            initial={reduceMotion ? undefined : 'hidden'}
            animate={reduceMotion ? undefined : 'show'}
          >
            <motion.p
              variants={reduceMotion ? undefined : nameVariants}
              className="script text-burgundy text-[clamp(1.95rem,12.5cqw,15rem)] leading-[0.85]"
            >
              Ralph &amp; Janice
            </motion.p>

            <motion.p
              variants={reduceMotion ? undefined : dateVariants}
              className="mt-[2.4%] font-sans text-[clamp(0.72rem,2.15cqw,2.7rem)] tracking-[0.13em] text-burgundy"
            >
              12 . 28 . 2026
            </motion.p>
          </motion.div>

          {/* Music Player - Bottom Right Corner */}
          <motion.button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            aria-pressed={isPlaying}
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.95 }}
            whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            className="
  absolute bottom-4 right-4 z-10
  inline-flex items-center gap-1
  rounded-full border border-[#e8dfd1]
  bg-[#f3eee5]/95 px-1.5 py-0.5
  font-serif text-[0.55rem] tracking-wide
  text-[#64252b] shadow-lg backdrop-blur-sm
  transition-colors duration-300
  hover:bg-[#e8dfd1]
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#64252b]
  sm:bottom-7 sm:right-7 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm
"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isPlaying ? 'pause' : 'play'}
                aria-hidden="true"
                initial={
                  reduceMotion ? false : { opacity: 0, scale: 0.5, rotate: -90 }
                }
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, scale: 0.5, rotate: 90 }
                }
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="inline-block"
              >
                {isPlaying ? 'Ⅱ' : '▶'}
              </motion.span>
            </AnimatePresence>
            <span>{isPlaying ? 'Pause' : 'Play Music'}</span>
          </motion.button>

          <audio
            ref={audioRef}
            src={weddingSong}
            loop
            preload="none"
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />
        </div>
      </div>
    </section>
  )
}
