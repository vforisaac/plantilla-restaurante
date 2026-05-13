import { businessConfig, getWhatsAppUrl } from "@/config/business.config";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { PremiumNavbar } from "@/components/layout/premium-navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { ConceptSection } from "@/components/sections/concept-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LocationSection } from "@/components/sections/location-section";
import { MenuSection } from "@/components/sections/services-section";
import { ReservationFlowSection } from "@/components/sections/booking-flow-section";
import { ReviewsSection } from "@/components/sections/reviews-section";

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl(businessConfig);

  return (
    <>
      <PremiumNavbar
        brandName={businessConfig.businessName}
        brandType={businessConfig.businessType}
        links={businessConfig.navbar.links}
        bookingLabel={businessConfig.navbar.bookingCtaLabel}
        bookingHref={whatsappUrl}
        mobileMenuLabel={businessConfig.navbar.mobileMenuLabel}
      />

      <main>
        <HeroSection config={businessConfig} />
        <MenuSection config={businessConfig} />
        <ExperienceSection config={businessConfig} />
        <ConceptSection config={businessConfig} />
        <ReservationFlowSection config={businessConfig} />
        <GallerySection config={businessConfig} />
        <ReviewsSection config={businessConfig} />
        <LocationSection config={businessConfig} />
        <FinalCtaSection config={businessConfig} />
        <SiteFooter config={businessConfig} />
      </main>

      <FloatingWhatsApp
        href={whatsappUrl}
        desktopLabel={businessConfig.floatingWhatsApp.desktopLabel}
        mobileLabel={businessConfig.floatingWhatsApp.mobileLabel}
        iconText={businessConfig.floatingWhatsApp.iconText}
      />
    </>
  );
}
