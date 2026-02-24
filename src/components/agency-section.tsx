import Heading from "./heading";
import SectionHeader from "./section-heading";

import ServiceIcon from "../assets/service.svg";
import ToolIcon from "../assets/tool.svg";
import SearchCheckboxIcon from "../assets/search-checkbox.svg";
import Container from "./container";
import HalfCircle from "../assets/half-circle.svg?react";
import DashedInner from "../assets/dashed-inner.svg?react";

const AgencySection = () => {
  return (
    <div className="mt-36.5 ">
      <Container>
        <div className="w-fit mx-auto flex flex-col gap-15">
          <SectionHeader subTitle="For Agencies">
            We fuel demand and empower agencies to
            <br /> execute with unmatched efficiency and reliability.
          </SectionHeader>
        </div>
        <div className="flex gap-10 items-center justify-center mt-15">
          <div className="flex flex-col gap-8 items-center max-w-[576px] w-full ">
            <Heading as="h4" className="font-semibold">
              Accelerate Business Growth
            </Heading>

            <div
              className="h-1.5 relative w-full"
              style={{
                backgroundImage:
                  "linear-gradient(93.66deg, rgba(25, 82, 241, 0.06) 0%, rgba(65, 141, 248, 0.06) 98.87%)",
              }}
            >
              <div
                className="absolute w-1/2 top-0 bottom-0"
                style={{
                  backgroundImage:
                    "linear-gradient(93.66deg, #1952F1 0%, #418DF8 98.87%)",
                }}
              ></div>
            </div>
          </div>

          <div className="flex flex-col gap-8 items-center">
            <Heading as="h4" className="font-normal text-nowrap">
              Technologiy & Data driven operations
            </Heading>

            <div
              className="h-1.5 relative w-full"
              style={{
                backgroundImage:
                  "linear-gradient(93.66deg, rgba(25, 82, 241, 0.06) 0%, rgba(65, 141, 248, 0.06) 98.87%)",
              }}
            ></div>
          </div>
        </div>

        <div className="mt-13.5 mx-auto w-full flex gap-10 ">
          {/* left */}
          <div className="border-black/4 border-2 rounded-[2.5rem] bg-white backdrop-blur-[84px] pt-15 pl-15 pr-15 grow">
            <div
              style={{
                background:
                  "linear-gradient(180deg, #FFFFFF 3.8%, rgba(255, 255, 255, 0) 66.33%)",

                boxShadow: "0px -20px 140px 0px #1F354A1F p-3",
              }}
              className="bordert-t-[2.5rem]"
            >
              <div
                className="border border-black/10 border-b-0 p-5 pb-6 flex flex-col gap-7.5 rounded-t-4xl items-center"
                style={{
                  background:
                    "linear-gradient(3.26deg, rgba(255, 255, 255, 0) 3.26%, rgba(227, 230, 250, 0.3) 88.12%)",
                }}
              >
                <p className="bg-linear-[109.6deg] text-start from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%] bg-clip-text text-transparent font-medium text-2xl -tracking-[5%]">
                  Unlock more business without increasing operational overhead
                </p>

                <div className="relative">
                  <HalfCircle />
                  <DashedInner className="absolute bottom-2 left-11" />

                  <div className="absolute left-[48%] -translate-x-1/2  space-y-4.5 bottom-4">
                    <span className="font-semibold text-5xl">70%</span>
                    <div className="">
                      <p className=" font-semibold text-lg">
                        Your DPD Resolution is Good
                      </p>

                      <span className="text-sm text-gray-400 -tracking-tight">
                        Last Check on 21 Apr
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* right */}
          <div
            className=" rounded-4xl p-10 flex flex-col gap-3 relative bg-white/3 basis-1/2"
            style={{
              boxShadow: "0px 26px 100px 0px #1F354A0A",
            }}
          >
            {/* Item 1 */}
            <div className="bg-white border border-black/5 rounded-3xl p-6 md:p-8 flex gap-6 md:gap-7.5 items-center">
              <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                <img
                  className="size-8 object-contain"
                  src={ServiceIcon}
                  alt="service"
                />
              </div>
              <p className="text-2xl font-medium text-black text-start w-full">
                Get more volume in your serviceable pincodes
              </p>
            </div>

            {/* Item 2 */}
            <div className="bg-white border border-black/5 rounded-3xl p-6 md:p-8 flex gap-6 md:gap-7.5 items-center">
              <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                <img
                  className="size-8 object-contain"
                  src={ToolIcon}
                  alt="tool"
                />
              </div>
              <p className="text-2xl font-medium text-black text-start w-full">
                Manage all allocations on a single tool allowing you to maximize
                resource utilization.
              </p>
            </div>

            {/* Item 3 */}
            <div className="bg-white border border-black/5 rounded-3xl p-6 md:p-8 flex gap-6 md:gap-7.5 items-center">
              <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                <img
                  className="size-8 object-contain"
                  src={SearchCheckboxIcon}
                  alt="search"
                />
              </div>
              <p className="text-2xl font-medium text-black text-start w-full">
                Discover pincodes with high potential to expand your
                serviceability
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AgencySection;
