import { BookingModal } from "@/components/ui/BookingModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ModalitiesSection } from "@/components/sections/ModalitiesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BookingModalProvider } from "@/components/providers/BookingModalProvider";

export default function Home() {
  return (
    <BookingModalProvider>
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <ModalitiesSection />
        <PricingSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFab />
      <BookingModal />
    </BookingModalProvider>
  );
}
