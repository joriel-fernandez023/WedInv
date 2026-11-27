import Footer from './components/Footer'
import InvitationHeader from './components/InvitationHeader'
import ScrollReveal from './components/ScrollReveal'

import DressCodeSection from './components/sections/DressCodeSection'
import EntourageSection from './components/sections/EntourageSection'
import GiftsSection from './components/sections/GiftsSection'
import Hero from './components/sections/Hero'
import LocationSection from './components/sections/LocationSection'
import ReminderSection from './components/sections/ReminderSection'
import RSVPSection from './components/sections/RSVPSection'
import SaveTheDateSection from './components/sections/SaveTheDateSection'
import WeddingGallery from './components/sections/WeddingGallery'
import WelcomeSection from './components/sections/WelcomeSection'
import WithLoveSection from './components/sections/WithLoveSection'

export default function App() {
  return (
    <div className="paper min-h-svh overflow-x-clip">
      <InvitationHeader />

      <main>
        <Hero />

        <ScrollReveal>
          <WelcomeSection />
        </ScrollReveal>

        <ScrollReveal>
          <SaveTheDateSection />
        </ScrollReveal>

        <ScrollReveal>
          <WeddingGallery />
        </ScrollReveal>

        <ScrollReveal>
          <EntourageSection />
        </ScrollReveal>

        <ScrollReveal>
          <DressCodeSection />
        </ScrollReveal>

        <ScrollReveal>
          <LocationSection />
        </ScrollReveal>

        <ScrollReveal>
          <ReminderSection />
        </ScrollReveal>

        <ScrollReveal>
          <GiftsSection />
        </ScrollReveal>

        <ScrollReveal>
          <WithLoveSection />
        </ScrollReveal>

        <ScrollReveal>
          <RSVPSection />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  )
}
