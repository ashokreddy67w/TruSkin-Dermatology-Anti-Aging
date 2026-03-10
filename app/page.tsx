// app/page.tsx
import HeroSection from '@/components/sections/HeroSection'
import TrustBar from '@/components/sections/TrustBar'
import DoctorProfile from '@/components/sections/DoctorProfile'
import ServicesOverview from '@/components/sections/ServicesOverview'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ClinicInfo from '@/components/sections/ClinicInfo'
import AppointmentCTA from '@/components/sections/AppointmentCTA'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <DoctorProfile />
      <ServicesOverview />
      <WhyChooseUs />
      <TestimonialsSection />
      <ClinicInfo />
      <AppointmentCTA />
    </>
  )
}
