import Hero from "../components/hero";
import Navbar from "../components/navbar";
import SectionHeader from "../components/section-heading";

const Homepage = () => {
  return (
    <div className="h-dvh w-full">
      <div className="text-center py-4.5 w-full hero-bg">
        <Navbar />

        <main className="pt-7">
          <Hero />

          {/* features section */}
          <section className="mt-30">
            <SectionHeader subTitle="For Lenders">
              We're changing the game with one
              <br /> complete agency management tool
            </SectionHeader>
          </section>

          {/* lenders */}
        </main>
      </div>
    </div>
  );
};

export default Homepage;
