import Hero from "../components/hero";
import Navbar from "../components/navbar";

const Homepage = () => {
  return (
    <div className="h-dvh w-full">
      <div className=" px-4 text-center py-4.5 w-full hero-bg">
        <Navbar />

        <main className="pt-7">
          <Hero />
        </main>
      </div>
    </div>
  );
};

export default Homepage;
