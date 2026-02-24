import Hero from "../components/hero";
import Navbar from "../components/navbar";
import FeatureSection from "../components/features";
import AgencySection from "../components/agency-section";
import TestimonialSection from "../components/testimonial-section";
import ContactSection from "../components/contact-section";

const Homepage = () => {
  return (
    <div className="h-dvh w-full">
      <div className="text-center py-4.5 w-full hero-bg">
        <Navbar />

        <main className="pt-7">
          <Hero />
          <FeatureSection />
          <AgencySection />
          <TestimonialSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
};

export default Homepage;
