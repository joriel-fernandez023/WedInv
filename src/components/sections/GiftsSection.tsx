import Ornament from '../Ornament'

export default function GiftsSection() {
  return (
    <section aria-label="Gifts and well wishes" className="pb-16 sm:pb-24">
      <div className="shell-narrow text-center">
        <Ornament className="text-gold" />

        <h2 className="script mt-5 text-[clamp(2.4rem,6vw,3.8rem)] text-wine">
          Gifts &amp; Well Wishes
        </h2>

        <p className="mt-6 text-ink">
          As love and commitment are what the day is all about, your presence is
          the one thing we cannot celebrate without. However, if you are
          thinking of giving a gift to help us on our way, a monetary gift for
          our future would be a delightful blessing.
        </p>
      </div>
    </section>
  )
}
