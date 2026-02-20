import AvatarGroup from "./avatar";
import Heading from "./heading";

const Hero = () => {
  return (
    <section className="space-y-8">
      <div className="inline-flex gap-4 items-center">
        <AvatarGroup />
        <span className="text-muted text-2xl tracking-normal font-medium capitalize">
          Businesses rely on Collectedge
        </span>
      </div>
      <Heading as="h1">Unified Platform for Late-Stage DPD Resolution</Heading>
    </section>
  );
};

export default Hero;

// background: linear-gradient(93.66deg, rgba(25, 82, 241, 0.0931) 0%, rgba(65, 141, 248, 0) 98.87%);
