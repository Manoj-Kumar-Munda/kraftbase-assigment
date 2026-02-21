import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import AvatarGroup from "./avatar";
import Button from "./button";
import Heading from "./heading";

import org1 from "../assets/orgs/org-1.png";
import org2 from "../assets/orgs/org-2.png";
import org3 from "../assets/orgs/org-3.png";
import org4 from "../assets/orgs/org-4.png";
import org5 from "../assets/orgs/org-5.png";
import org6 from "../assets/orgs/org-6.png";
import org7 from "../assets/orgs/org-7.png";

const orgs = [
  { id: 1, src: org1, alt: "Logo 1" },
  { id: 2, src: org2, alt: "Logo 2" },
  { id: 3, src: org3, alt: "Logo 3" },
  { id: 4, src: org4, alt: "Logo 4" },
  { id: 5, src: org5, alt: "Logo 5" },
  { id: 6, src: org6, alt: "Logo 6" },
  { id: 7, src: org7, alt: "Logo 7" },
];

const Hero = () => {
  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="space-y-8">
          <div className="inline-flex gap-4 items-center">
            <AvatarGroup />
            <span className="text-muted text-2xl tracking-normal font-medium capitalize">
              Businesses rely on Collectedge
            </span>
          </div>
          <Heading as="h1" className="leading-[1.14]">
            Unified Platform for Late-Stage DPD Resolution
          </Heading>
        </div>

        <p className="text-2xl text-muted font-medium">
          Our tool is designed with agencies & collection managers in mind,
          <br />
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
      </div>

      <div className="mt-32 w-full max-w-5xl mx-auto px-4">
        <div className="flex w-full justify-center mb-15 px-8">
          <p className="hero-divider flex items-center gap-6 w-full text-muted font-bold text-2xl">
            <span className="">
              Join{" "}
              <span className="text-foreground font-extrabold ">4,000+ </span>
              Companies Already Grow
            </span>
          </p>
        </div>

        <div
          className="relative flex overflow-hidden group gap-8 py-4 w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          }}
        >
          <div className="flex shrink-0 w-max gap-8 animate-marquee">
            {[...orgs, ...orgs].map((org, idx) => (
              <div
                key={`org1-${org.id}-${idx}`}
                className="flex items-center justify-center h-15.5 p-5 border border-gray-200/60 rounded-2xl"
              >
                <img src={org.src} alt={org.alt} className="object-contain" />
              </div>
            ))}
          </div>

          <div className="flex shrink-0 w-max gap-8 animate-marquee ">
            {[...orgs, ...orgs].map((org, idx) => (
              <div
                key={`dup-${org.id}-${idx}`}
                className="flex items-center justify-center h-15.5 p-5 border border-gray-200/60 rounded-xl bg-gray-50/30"
              >
                <img src={org.src} alt={org.alt} className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
