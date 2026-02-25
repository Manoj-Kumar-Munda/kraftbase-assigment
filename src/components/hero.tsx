import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import AvatarGroup from "./avatar";
import Button from "./button";
import Heading from "./heading";

import OrgMarquee from "./org-marquee";
import heroScore from "../assets/hero-score.png";
import heroService from "../assets/hero-service.png";
import heroStats from "../assets/hero-stats.png";
import heroUser1 from "../assets/hero-user-1.png";
import heroUser2 from "../assets/hero-user-2.png";
import DollarIcon from "../assets/DollarIcon.svg?react";
import FlashIcon from "../assets/ServiceFlashIcon.svg?react";
import SpeedometorIcon from "../assets/speedometor.svg?react";
import CallIcon from "../assets/CallIcon.svg?react";
import BodyText from "./body-text";

const HeroCards = () => {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-full hidden 8xl:block  z-10 max-w-8xl">
      {/* left cards */}
      <div className="rotate-[9.38deg] w-[361px] h-[388px] top-6 relative shadow-[32px_88px_180px_0px_#1F354A14] rounded-4xl">
        <div className="absolute top-16 -right-10 rounded-full flex justify-center items-center z-20 size-19.5 -rotate-12 bg-[linear-gradient(167.72deg,#FFFFFF_13.13%,#EEEFFA_51.81%,#FFFFFF_88.32%)]">
          <SpeedometorIcon />
        </div>
        <div className="w-full h-full absolute -z-10 top-12 -rotate-9 scale-110 rounded-4xl bg-white/70" />
        <img
          src={heroScore}
          alt="operation-health"
          className="object-contain drop-shadow-[32px_88px_180px_#1F354A14]"
        />
      </div>

      <div className="w-[334px] h-[308px] -rotate-[5.27deg]  relative top-12">
        <div className="w-full h-full absolute -z-10 top-8 -left-12 -rotate-9 rounded-4xl bg-white/80 scale-105 shadow-[32px_88px_180px_0px_#1F354A14]" />
        <img
          src={heroService}
          alt="hero-service"
          className="object-contain shadow-[32px_88px_180px_#1F354A14] rounded-4xl"
        />

        <div className="absolute bottom-2 left-10 rounded-full flex justify-center items-center z-20 size-15 -rotate-12 bg-[linear-gradient(167.72deg,#FFFFFF_13.13%,#EEEFFA_51.81%,#FFFFFF_88.32%)]">
          <FlashIcon className="size-9 rounded-full" />
        </div>
      </div>

      {/* right cards */}
      <div className="absolute top-0 right-0 flex flex-col items-end">
        <div className="relative">
          <div className="w-[448px] h-[420px] relative top-7 -right-32 rotate-9 shadow-[32px_88px_180px_0px_#1F354A14] rounded-4xl">
            <div className="absolute -top-11 right-56 rounded-full flex justify-center items-center z-20 size-19 -rotate-12 bg-[linear-gradient(167.72deg,#FFFFFF_13.13%,#EEEFFA_51.81%,#FFFFFF_88.32%)] shadow-[0_24px_100px_0_#1F2A4A2E]">
              <DollarIcon />
            </div>
            <div className="w-full h-full absolute -z-10 top-12 -left-10 -rotate-15 scale-105 rounded-4xl bg-white/55 shadow-[32px_88px_180px_0px_#1F354A14]" />
            <img
              src={heroStats}
              alt="hero-stats"
              className="object-contain drop-shadow-[32px_88px_180px_#1F354A14]"
            />
          </div>

          <div className="relative z-10 -rotate-2 -right-1/4 top-20 shadow-[-72px_40px_140px_0px_#1F354A1A] rounded-4xl w-fit">
            <div className="absolute size-17.5 rounded-full flex justify-center items-center z-20 -rotate-12 -top-10 left-20 bg-[linear-gradient(167.72deg,#FFFFFF_13.13%,#EEEFFA_51.81%,#FFFFFF_88.32%)] shadow-[0_24px_100px_0_#1F2A4A2E]">
              <CallIcon className="size-9.5" />
            </div>
            <img src={heroUser1} className="h-33" />
          </div>

          <div className="relative -z-10 -right-[60%] top-[80px] w-fit rotate-4">
            <div className="w-full h-full absolute -z-10 top-3 -left-5 -rotate-3 rounded-[24px] bg-white/70 shadow-[-72px_40px_140px_0px_#1F354A1A] backdrop-blur-md" />
            <img
              src={heroUser2}
              className="h-[70px] object-contain rounded-[20px] shadow-[-72px_40px_140px_0px_#1F2A4A1A]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="w-full relative overflow-y-visible text-center">
      <HeroCards />

      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-16 relative z-20 pt-10">
        <div className="space-y-4 sm:space-y-8">
          <div className="inline-flex gap-2 sm:gap-4 items-center flex-wrap justify-center">
            <AvatarGroup />
            <BodyText>Businesses Rely on Collectedge</BodyText>
          </div>
          <Heading as="h1" className="leading-[1.14]">
            Unified Platform for Late-Stage{" "}
            <span className="relative inline-block pl-3 sm:pl-4 z-10">
              <span className="relative z-10 bg-clip-text text-transparent bg-linear-[109.6deg] from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%]">
                DPD Resolution.
              </span>
              <span
                className="absolute left-0 w-[110%] top-0 bottom-0 -z-10 border-l-[3px] border-[#1952f1]"
                style={{
                  background:
                    "linear-gradient(93.66deg, rgba(25, 82, 241, 0.0931) 0%, rgba(65, 141, 248, 0) 98.87%)",
                }}
              />
            </span>
          </Heading>
        </div>

        <BodyText>
          Our tool is designed with agencies & collection managers in mind,
          <br className="hidden md:block" />
          ensuring user-friendly experience tailored to their needs
        </BodyText>

        <div className="flex gap-6 sm:gap-11 items-center justify-center">
          <Button variant="primary" className="relative z-40">
            Get free Trial
            <ArrowUpRight className="size-4 sm:size-6" />
            <span
              className="absolute -z-10 w-full h-full -bottom-full scale-x-[1.3] scale-y-150 block"
              style={{
                background:
                  "linear-gradient(181.68deg, rgba(28, 82, 223, 0.4) 1.06%, rgba(28, 82, 223, 0) 98.23%)",

                filter: "blur(52px)",
              }}
            />
          </Button>

          <Button variant="secondary" className="flex gap-2">
            How we work
            <ArrowDownRight className="size-4 sm:size-6" />
          </Button>
        </div>
      </div>

      <OrgMarquee />
    </section>
  );
};

export default Hero;
