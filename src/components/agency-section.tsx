import Heading from "./heading";
import SectionHeader from "./section-heading";

import ServiceIcon from "../assets/service.svg";
import ToolIcon from "../assets/tool.svg";
import SearchCheckboxIcon from "../assets/search-checkbox.svg";
import Container from "./container";
import HalfCircle from "../assets/half-circle.svg?react";
import BodyText from "./body-text";

const AgencySection = () => {
  return (
    <div className="mt-20 sm:mt-36.5 ">
      <Container>
        <div className="w-fit mx-auto flex flex-col gap-15">
          <SectionHeader subTitle="For Agencies">
            We fuel demand and empower agencies to
            <br className="hidden lg:block" /> execute with unmatched efficiency
            and reliability.
          </SectionHeader>
        </div>
        <div className="mt-10 sm:mt-13.5 mx-auto w-full flex flex-col lg:flex-row gap-6 sm:gap-10 items-stretch">
          {/* left side */}
          <div className="flex flex-col gap-6 sm:gap-8 w-full lg:basis-1/2">
            <div className="flex flex-col gap-6 sm:gap-8 items-center lg:max-w-[576px] w-full">
              <Heading
                as="h4"
                className="font-semibold text-center w-full lg:w-auto"
              >
                Accelerate Business Growth
              </Heading>

              <div
                className="h-1.5 relative w-full lg:max-w-[576px]"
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

            <div className="border-black/4 border-2 rounded-[2.5rem] bg-white backdrop-blur-[84px] pt-8 sm:pt-12 lg:pt-15 px-4 sm:px-8 lg:px-15 grow w-full lg:w-auto overflow-hidden lg:overflow-visible">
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
                  <p className="bg-linear-[109.6deg] text-start from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%] bg-clip-text text-transparent font-medium text-lg sm:text-xl lg:text-2xl -tracking-[5%]">
                    Unlock more business without increasing operational overhead
                  </p>

                  <div className="relative w-full max-w-[500px] mx-auto">
                    <HalfCircle className="w-full h-auto" />

                    <div className="absolute  bottom-2 left-1/2 -translate-x-1/2 space-y-2 sm:space-y-4.5 sm:bottom-4 text-center px-2 w-full ">
                      <span className="font-semibold text-3xl sm:text-5xl">
                        70%
                      </span>
                      <div className="">
                        <p className="font-semibold text-xs sm:text-lg">
                          Your DPD Resolution is Good
                        </p>

                        <span className="text-[10px] sm:text-sm text-gray-400 -tracking-tight">
                          Last Check on 21 Apr
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* right side */}
          <div className="flex flex-col gap-6 sm:gap-8 w-full lg:basis-1/2">
            <div className="flex flex-col gap-6 sm:gap-8 items-center lg:max-w-[576px] w-full">
              <Heading
                as="h4"
                className="font-normal text-center sm:text-nowrap w-full lg:w-auto"
              >
                Technology & Data driven operations
              </Heading>

              <div
                className="h-1.5 relative w-full lg:max-w-[576px]"
                style={{
                  backgroundImage:
                    "linear-gradient(93.66deg, rgba(25, 82, 241, 0.06) 0%, rgba(65, 141, 248, 0.06) 98.87%)",
                }}
              ></div>
            </div>

            <div
              className="rounded-4xl p-4 sm:p-6 lg:p-10 flex flex-col gap-3 relative bg-white/3 w-full"
              style={{
                boxShadow: "0px 26px 100px 0px #1F354A0A",
              }}
            >
              {/* Item 1 */}
              <div className="bg-white border border-black/5 rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-7.5 items-start sm:items-center">
                <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                  <img
                    className="size-8 object-contain"
                    src={ServiceIcon}
                    alt="service"
                  />
                </div>
                <BodyText color="black">
                  Get more volume in your serviceable pincodes
                </BodyText>
              </div>

              {/* Item 2 */}
              <div className="bg-white border border-black/5 rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-7.5 items-start sm:items-center">
                <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                  <img
                    className="size-8 object-contain"
                    src={ToolIcon}
                    alt="tool"
                  />
                </div>
                <BodyText color="black">
                  Manage all allocations on a single tool allowing you to
                  maximize resource utilization.
                </BodyText>
              </div>

              {/* Item 3 */}
              <div className="bg-white border border-black/5 rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-7.5 items-start sm:items-center">
                <div className="size-15 flex shrink-0 justify-center items-center rounded-full">
                  <img
                    className="size-8 object-contain"
                    src={SearchCheckboxIcon}
                    alt="search"
                  />
                </div>
                <BodyText color="black">
                  Discover pincodes with high potential to expand your
                  serviceability
                </BodyText>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AgencySection;
