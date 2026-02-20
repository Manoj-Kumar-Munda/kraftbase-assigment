import Heading from "../components/heading";
import Navbar from "../components/navbar";

const Homepage = () => {
  return (
    <div className="h-dvh hero-bg">
      <div className=" max-w-6xl px-4 text-center mx-auto py-4.5">
        <Navbar />

        <Heading as="h1">
          Unified Platform for Late-Stage DPD Resolution
        </Heading>
      </div>
    </div>
  );
};

export default Homepage;
