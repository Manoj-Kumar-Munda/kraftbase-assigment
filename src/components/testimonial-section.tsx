import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import Button from "./button";
import Container from "./container";
import SectionHeader from "./section-heading";
import UserPriya from "../assets/priya.jpg";

import QuoteEnd from "../assets/quote-end.svg?react";
import FacebookIcon from "../assets/fb.svg?react";
import { cn } from "../lib/utils";
import BodyText from "./body-text";

const TestimonialCard = ({ isCurrentActive }: { isCurrentActive: boolean }) => {
  return (
    <div
      className={cn(
        "rounded-[2.75rem] p-5 space-y-7.5 transition-all duration-300 w-[calc(50%-0.75rem)] shrink-0 relative",
        isCurrentActive
          ? "bg-white z-10"
          : "bg-black/2 opacity-40 scale-95 z-0",
      )}
      style={{
        boxShadow: isCurrentActive ? "0px 96px 250px 0px #1F354A14" : "none",
      }}
    >
      {isCurrentActive && (
        <>
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#E0E7FF] rounded-full blur-[80px] -z-10 mix-blend-multiply opacity-70 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#E0E7FF] rounded-full blur-[80px] -z-10 mix-blend-multiply opacity-70 pointer-events-none" />
        </>
      )}
      <div
        className={cn(
          "p-10 flex flex-col gap-8 text-start border border-black/10 rounded-4xl relative overflow-hidden",
          isCurrentActive ? "bg-white/80 backdrop-blur-sm" : "",
        )}
      >
        <div className="flex justify-between items-center relative">
          {/* profile */}
          <div className="flex gap-4.5 text-start">
            <img
              src={UserPriya}
              alt="user-priya"
              className="size-18.5 rounded-full object-cover"
            />

            <div>
              <p className="text-[1.75rem] font-semibold">Priya</p>
              <p className="font-medium text-xl text-muted">
                Head of Risk & Collections
              </p>
            </div>
          </div>

          <QuoteEnd />
        </div>
        <BodyText className="italic" color="black">
          Since implementing the Collectedge platform, we've seen a 40%
          improvement in resolving delinquent payment disputes within the first
          30 days. The automation and transparency it brings have transformed
          how our collections team operates — reducing manual overhead and
          improving customer trust. It’s become an essential part of our risk
          management toolkit.
        </BodyText>

        <div className="flex justify-between items-center">
          <div className="relative flex justify-start gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="fill-yellow-500 stroke-transparent"
              />
            ))}
          </div>

          <FacebookIcon className="opacity-40 mix-blend-luminosity size-11" />
        </div>
      </div>

      <div
        className={cn(
          "flex justify-center gap-4",
          !isCurrentActive && " hidden",
        )}
      >
        <button className="border border-gradient-end size-16 flex justify-center items-center rounded-full">
          <ChevronLeft />
        </button>

        <button
          className="border border-gradient-end size-16 flex justify-center items-center rounded-full"
          style={{
            background: "linear-gradient(93.66deg, #1952F1 0%, #418DF8 98.87%)",
          }}
        >
          <ChevronRight className="text-white" />
        </button>
      </div>
    </div>
  );
};

const TestimonialSection = () => {
  return (
    <section className="mt-45 overflow-x-hidden w-full pb-10">
      <Container className="flex flex-col items-center">
        <SectionHeader subTitle="For Agencies">
          Trusted by Professionals
        </SectionHeader>

        <div className="w-full relative mt-20">
          <div className="flex items-center justify-center gap-12.5 w-full relative">
            <TestimonialCard isCurrentActive={false} />
            <TestimonialCard isCurrentActive={true} />
            <TestimonialCard isCurrentActive={false} />
          </div>
        </div>

        <Button className="mt-14" variant="primary">
          View All
          <ArrowUpRight />
        </Button>
      </Container>
    </section>
  );
};

export default TestimonialSection;
