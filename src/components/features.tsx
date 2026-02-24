import Container from "./container";
import SectionHeader from "./section-heading";
import LendersCard, {
  CardHeader,
  CardDescription,
  CardContent,
} from "./lenders-card";
import GroupIcon from "../assets/user-group.svg?react";
import ToggleIcon from "../assets/toggle-buttons.svg?react";

import UserCard1 from "../assets/user-1.png";
import UserCard2 from "../assets/user-3.png";
import UserCard3 from "../assets/user-4.png";

import CustomizableCardImage from "../assets/customizable-card.png";

import AnalyticsIcon from "../assets/analytics-up.svg?react";
import HeroStatsImage from "../assets/hero-stats.png";
import OperationalHealthImage from "../assets/hero-score.png";
import { Plus } from "lucide-react";
import DiscoverIcon from "../assets/discover.svg?react";

import ServicesImage from "../assets/hero-service.png";
import ServiceEnquiryImage from "../assets/service-enquiry.png";

/*Card 1 */
const IntuitiveCard = () => (
  <LendersCard className="p-6 sm:p-15 lg:p-10 xl:p-12 border-b lg:border-b-0 lg:border-t lg:border-r border-black/10">
    <div className="flex flex-col sm:gap-6 gap-3 text-start">
      <CardHeader
        cardTitle="Intuitive & Agent Focused"
        icon={<GroupIcon className="sm:size-9.5 size-6" />}
      />

      <CardDescription>
        Our tool is designed with agencies & collection managers in mind,
        <br className="xl:block hidden" /> ensuring user-friendly experience
        tailored to their needs
      </CardDescription>
    </div>

    <CardContent className="flex items-center justify-center p-2 sm:p-4 lg:p-6 h-[220px] sm:h-[300px] lg:h-[390px]">
      <div className="relative w-full max-w-[300px] sm:max-w-[430px] lg:max-w-[520px] mx-auto z-10">
        <div className="h-[58px] sm:h-[100px] lg:h-[120px] -rotate-2 relative z-10">
          <img
            src={UserCard1}
            alt="user-1"
            className="h-full w-auto max-w-full sm:rounded-4xl rounded-3xl object-contain shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>

        <div className="h-[50px] sm:h-[86px] lg:h-[104px] rotate-3 relative z-0 left-10 sm:left-16 lg:left-20">
          <img
            src={UserCard2}
            alt="user-2"
            className="h-full w-auto max-w-full sm:rounded-4xl rounded-3xl object-contain shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>

        <div className="h-[50px] sm:h-[86px] lg:h-[104px] rotate-1">
          <img
            src={UserCard3}
            alt="user-3"
            className="h-full w-auto max-w-full sm:rounded-4xl rounded-3xl object-contain shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>
      </div>
    </CardContent>
  </LendersCard>
);

/*Card 2*/
const CustomizableCard = () => (
  <LendersCard className="p-6 sm:p-15 lg:p-10 xl:p-12 border-b lg:border-b-0 lg:border-t border-black/10">
    <div className="flex flex-col sm:gap-6 gap-3 text-start">
      <CardHeader
        cardTitle="Highly Customizable"
        icon={<ToggleIcon className="sm:size-9.5 size-6" />}
      />

      <CardDescription>
        Our tool is designed with agencies & collection managers in mind,
        <br className="xl:block hidden" /> ensuring user-friendly experience
        tailored to their needs
      </CardDescription>
    </div>

    <CardContent className="relative flex items-center justify-center p-2 sm:p-4 lg:p-6 h-[220px] sm:h-[300px] lg:h-[390px] overflow-hidden">
      <img
        src={CustomizableCardImage}
        alt="Customizable card visualization"
        className="w-full h-full object-contain rounded-3xl sm:rounded-4xl"
      />
    </CardContent>
  </LendersCard>
);

/*Card 3*/
const DataCard = () => (
  <LendersCard className="p-6 2xl:p-15 lg:p-10 xl:p-12 border-b lg:border-b-0 lg:border-t lg:border-r border-black/10 overflow-hidden">
    <div className="flex flex-col sm:gap-6 gap-3 text-start">
      <CardHeader
        cardTitle="Driven by Data"
        icon={<AnalyticsIcon className="sm:size-9.5 size-6" />}
      />

      <CardDescription>
        Our data-driven approach equips collection managers with insights
        <br className="xl:block hidden" /> to make informed & actionable
        decisions
      </CardDescription>
    </div>

    <CardContent className="relative overflow-visible flex flex-row items-center justify-between p-2 pt-6 sm:pt-10 pb-8 sm:pb-14 gap-3 sm:gap-6">
      <div className="w-[58%]">
        <img
          src={HeroStatsImage}
          alt="hero-stats"
          className="w-full h-auto object-contain rounded-xl sm:rounded-4xl"
          style={{
            boxShadow: "0px 20px 170px 0px #1F354A2E",
          }}
        />
      </div>

      <div className="flex flex-col justify-center gap-3 sm:gap-5 w-[38%]">
        <div className="w-full">
          <img
            src={OperationalHealthImage}
            className="w-full h-auto rounded-xl sm:rounded-4xl"
            alt=""
            style={{
              boxShadow: "0px 40px 140px 0px #1F354A14",
            }}
          />
        </div>

        <div
          className="w-full py-4 sm:py-7 border-2 border-dashed border-gradient-start rounded-lg sm:rounded-2xl flex justify-center items-center"
          style={{
            background:
              "linear-gradient(93.66deg, rgba(25, 82, 241, 0.14) 0%, rgba(65, 141, 248, 0.14) 98.87%)",
          }}
        >
          <Plus className="text-gradient-start" />
        </div>
      </div>
    </CardContent>
  </LendersCard>
);

/*Card 4*/
const AgencyPartnersCard = () => {
  return (
    <LendersCard className="p-6 sm:p-15 lg:p-10 xl:p-12 lg:border-t border-black/10 lg:pr-0">
      <CardHeader
        cardTitle="Discover Agency Partners"
        icon={<DiscoverIcon className="sm:size-9.5 size-6" />}
      />

      <CardDescription className="text-start">
        Discover top-performing, tech-driven agencies designed to
        <br className="xl:block hidden" /> deliver results with minimal
        overhead.
      </CardDescription>

      <CardContent className="grow border flex justify-center items-center">
        <div className="relative">
          <img
            src={ServicesImage}
            alt="service image"
            className="h-[200px] sm:h-[318px] rounded-3xl sm:rounded-4xl rotate-3 object-contain"
            style={{
              boxShadow: "0px 40px 140px 0px #1F354A26",
            }}
          />

          <div className="absolute z-10 -right-1/3 -rotate-8 -bottom-4">
            <img
              className="h-18 sm:h-27 object-contain"
              src={ServiceEnquiryImage}
              alt="service enquiry image"
            />
          </div>
        </div>
      </CardContent>
    </LendersCard>
  );
};

const FeatureSection = () => {
  return (
    <section className="sm:mt-30 mt-16 mx-auto">
      <Container className="sm:space-y-15 space-y-8">
        <SectionHeader subTitle="For Lenders">
          We're changing the game with one
          <br className="sm:block hidden" /> complete agency management tool
        </SectionHeader>

        <div className="relative mx-auto">
          <div
            className="absolute left-1/2 -translate-x-1/2 w-[80%] h-[200px] -bottom-8 -z-10 rounded-full"
            style={{
              background: "radial-gradient(ellipse, #D4CEF9 0%",
              filter: "blur(145px)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
            <IntuitiveCard />
            <CustomizableCard />
            <DataCard />
            <AgencyPartnersCard />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FeatureSection;
