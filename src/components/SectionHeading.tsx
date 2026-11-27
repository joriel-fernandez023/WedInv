import Ornament from './Ornament'

type SectionHeadingProps = {
  title: string
  eyebrow?: string
  tone?: 'wine' | 'cream'
  className?: string
}

export default function SectionHeading({
  title,
  eyebrow,
  tone = 'wine',
  className = '',
}: SectionHeadingProps) {
  const onDark = tone === 'cream'

  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${onDark ? 'text-gold-light' : 'text-gold'}`}>
          {eyebrow}
        </p>
      )}

      <h2
        className={`script mt-3 text-[clamp(2.8rem,7.5vw,5.6rem)] leading-[1.05] ${
          onDark ? 'text-cream' : 'text-wine'
        }`}
      >
        {title}
      </h2>

      <Ornament
        className={`mt-4 ${onDark ? 'text-gold-light' : 'text-gold'}`}
      />
    </div>
  )
}
