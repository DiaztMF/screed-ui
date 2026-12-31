import { createFileRoute } from "@tanstack/react-router"

import { AboutSection } from "@/components/landing-page/about-section"
import { BlogSection } from "@/components/landing-page/blog-section"
import { ContactSection } from "@/components/landing-page/contact-section"
import { CTASection } from "@/components/landing-page/cta-section"
import { FaqSection } from "@/components/landing-page/faq-section"
import { FeaturesSection } from "@/components/landing-page/features-section"
import { LandingFooter } from "@/components/landing-page/footer"
import { HeroSection } from "@/components/landing-page/hero-section"
import { LogoCarousel } from "@/components/landing-page/logo-carousel"
import { LandingNavbar } from "@/components/landing-page/navbar"
import { PricingSection } from "@/components/landing-page/pricing-section"
import { StatsSection } from "@/components/landing-page/stats-section"
import { TeamSection } from "@/components/landing-page/team-section"
import { TestimonialsSection } from "@/components/landing-page/testimonials-section"

export const Route = createFileRoute("/")({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      <main>
        <HeroSection />
        <LogoCarousel />
        <StatsSection />
        <AboutSection />
        <FeaturesSection />
        <TeamSection />
        <PricingSection />
        <TestimonialsSection />
        <BlogSection />
        <FaqSection />
        <CTASection />
        <ContactSection />
      </main>

      <LandingFooter />
    </div>
  )
}
