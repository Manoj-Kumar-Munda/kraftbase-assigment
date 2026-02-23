import Heading from "./heading";
import SectionHeader from "./section-heading";

const AgencySection = () => {
  return (
    <div className="mt-36.5 ">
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

      <div className="mt-13.5"></div>
    </div>
  );
};

export default AgencySection;
