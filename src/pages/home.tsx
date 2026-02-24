import Hero from "../components/hero";
import Navbar from "../components/navbar";
import FeatureSection from "../components/features";
import AgencySection from "../components/agency-section";
import TestimonialSection from "../components/testimonial-section";
import ContactSection from "../components/contact-section";

const Homepage = () => {
  return (
    <div className="h-dvh w-full overflow-x-hidden">
      <div className=" w-full">
        <div className="hero-bg py-2 md:py-4.5 px-2 sm:px-4 xl:px-8 8xl:px-20">
          <Navbar />
          <Hero />
        </div>

        <main className="pt-7">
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
