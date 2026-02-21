import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import AvatarGroup from "./avatar";
import Button from "./button";
import Heading from "./heading";

const Hero = () => {
  return (
    <section className="space-y-16">
      <div className="space-y-8">
        <div className="inline-flex gap-4 items-center">
          <AvatarGroup />
          <span className="text-muted text-2xl tracking-normal font-medium capitalize">
            Businesses rely on Collectedge
          </span>
        </div>
        <Heading as="h1">
          Unified Platform for Late-Stage DPD Resolution
        </Heading>
      </div>

      <p className="text-2xl text-muted font-medium">
        Our tool is designed with agencies & collection managers in mind,
        ensuring user-friendly experience tailored to their needs
      </p>

      <div className="inline-flex gap-11 items-center">
        <Button variant="primary">
          Get free Trial
          <ArrowUpRight />
        </Button>

        <Button variant="primary" className="flex gap-2">
          How we work
          <ArrowDownRight />
        </Button>
      </div>
    </section>
  );
};

export default Hero;
