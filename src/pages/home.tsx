import Hero from "../components/hero";
import Navbar from "../components/navbar";

const Homepage = () => {
  return (
    <div className="h-dvh hero-bg">
      <div className=" max-w-6xl px-4 text-center mx-auto py-4.5">
        <Navbar />

        <main className="pt-7">
          <Hero />
        </main>
      </div>
    </div>
  );
};

export default Homepage;
