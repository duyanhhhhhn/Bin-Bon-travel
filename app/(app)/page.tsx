
import Banner from "@/components/home/Banner";
import WhyChooseUs from "@/components/home/Whychooseme";
import ExploreDestinations from "@/components/home/ExploreDestinations";
import CarRentalService from "@/components/home/CarRentalService";
import Feedback from "@/components/home/Feedback";
import CTASection from "@/components/home/Cta";


export default function TravelLandingPage() {
  return (
    <div className="bg-white text-text-main font-display overflow-x-hidden antialiased">
      {/* --- Hero Section --- */}
      <Banner />
      {/* --- Why choose us--- */}
      <WhyChooseUs />

      {/* --- Explore / Hotel List Section --- */}
      <ExploreDestinations />

      {/* --- Car Rental Service Section --- */}
      <CarRentalService />

      {/* --- Feedback Section --- */}
      <Feedback />
      {/* --- CTA Banner --- */}
      <CTASection />

    </div>
  );
}
