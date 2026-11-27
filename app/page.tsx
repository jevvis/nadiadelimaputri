import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import WorkGallery, { OrganisationGallery, ActivityGallery } from '@/components/WorkGallery'
import {
  AboutSection,
  EducationSection,
  AwardsSection,
  SkillsSection,
  PersonalSkillsSection,
} from '@/components/Sections'
import Contact from '@/components/Contact'
import FadeInSection from '@/components/FadeInSection'
import Intro from '@/components/Intro'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Intro />
      <Navbar />
      <Hero />
      <FadeInSection>
        <AboutSection />
      </FadeInSection>
      <FadeInSection>
        <EducationSection />
      </FadeInSection>
      <FadeInSection>
        <WorkGallery />
      </FadeInSection>
      <FadeInSection>
        <OrganisationGallery />
      </FadeInSection>
      <FadeInSection>
        <ActivityGallery />
      </FadeInSection>
      <FadeInSection>
        <AwardsSection />
      </FadeInSection>
      <FadeInSection>
        <SkillsSection />
      </FadeInSection>
      <FadeInSection>
        <PersonalSkillsSection />
      </FadeInSection>
      <FadeInSection>
        <Contact />
      </FadeInSection>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-[var(--card-border)]">
        <p className="text-[var(--muted)] text-sm">
          © {new Date().getFullYear()} Nadia Delima Putri, S.K.M. All rights reserved.
        </p>
      </footer>
    </main>
  )
}
