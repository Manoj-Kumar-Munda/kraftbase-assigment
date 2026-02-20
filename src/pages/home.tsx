import AvatarGroup from "../components/avatar";
import Heading from "../components/heading";
import Navbar from "../components/navbar";

const Homepage = () => {
  return (
    <div className="h-dvh hero-bg">
      <div className=" max-w-6xl px-4 text-center mx-auto py-4.5">
        <Navbar />

        <main className="pt-7 space-y-8">
          <div className="inline-flex gap-4 items-center">
            <AvatarGroup />
            <span className="text-muted text-2xl tracking-normal font-medium capitalize">
              Businesses rely on Collectedge
            </span>
          </div>
          <Heading as="h1">
            Unified Platform for Late-Stage DPD Resolution
          </Heading>
        </main>
      </div>
    </div>
  );
};

export default Homepage;
