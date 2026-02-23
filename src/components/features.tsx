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

import FlashIcon from "../assets/flash.svg?react";
import SettingIcon from "../assets/SettingIcon.svg?react";
import CodingIcon from "../assets/code.svg?react";
import DatabaseIcon from "../assets/database.svg?react";
import WalletIcon from "../assets/wallet.svg?react";

import FlashTopLeftLine from "../assets/flash-top-left.svg?react";
import FlashTopRightLine from "../assets/flash-top-right.svg?react";
import SettingToFlashLine from "../assets/setting-to-flash.svg?react";
import CodeToFlashLine from "../assets/code-to-flash.svg?react";
import DbToFlashLine from "../assets/db-to-flash.svg?react";
import WalletToFlashLine from "../assets/wallet-to-flash.svg?react";

import AnalyticsIcon from "../assets/analytics-up.svg?react";
import HeroStatsImage from "../assets/hero-stats.png";
import OperationalHealthImage from "../assets/hero-score.png";
import { Plus } from "lucide-react";
import DiscoverIcon from "../assets/discover.svg?react";

import ServicesImage from "../assets/hero-service.png";
import ServiceEnquiryImage from "../assets/service-enquiry.png";

/*Card 1 */
const IntuitiveCard = () => (
  <LendersCard className="pl-15 pr-15 border-t border-r">
    <div className="flex flex-col gap-6 text-start">
      <CardHeader
        cardTitle="Intuitive & Agent Focused"
        icon={<GroupIcon className="size-9.5" />}
      />

      <CardDescription>
        Our tool is designed with agencies & collection managers in mind,
        <br /> ensuring user-friendly experience tailored to their needs
      </CardDescription>
    </div>

    <CardContent>
      <div className="relative max-w-fit mx-auto z-10">
        <div className="h-[126px] -rotate-2 relative z-10">
          <img
            src={UserCard1}
            alt="user-1"
            className="h-full aspect-auto rounded-4xl shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>

        <div className="h-[109px] rotate-3 relative z-0 left-20">
          <img
            src={UserCard2}
            alt="user-2"
            className="h-full aspect-auto rounded-4xl shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>

        <div className="h-24 rotate-1">
          <img
            src={UserCard3}
            alt="user-3"
            className="h-full aspect-auto rounded-3xl shadow-[0px_40px_108px_0px_#1F354A1A]"
          />
        </div>
      </div>
    </CardContent>
  </LendersCard>
);

/*Card 2*/
const CustomizableCard = () => (
  <LendersCard className="pl-15 border-t">
    <div className="flex flex-col gap-6 text-start">
      <CardHeader
        cardTitle="Highly Customizable"
        icon={<ToggleIcon className="size-9.5" />}
      />

      <CardDescription>
        Our tool is designed with agencies & collection managers in mind,
        <br /> ensuring user-friendly experience tailored to their needs
      </CardDescription>
    </div>

    <CardContent className="relative overflow-visible flex items-center justify-center p-0">
      <div
        className="relative w-full mx-auto max-w-full py-8 rounded-4xl"
        style={{
          background:
            "linear-gradient(179.99deg, rgba(202, 235, 253, 0.19) 23.13%, rgba(206, 213, 249, 0.19) 69.16%)",
          backdropFilter: "blur(136px)",
        }}
      >
        <div className="inline-flex items-center justify-center gap-[90px] mx-auto py-[73px]">
          {/* Left icons */}
          <div className="flex flex-col gap-17.5 relative">
            <div
              className="relative size-17.5 bg-white rounded-full flex items-center justify-center"
              style={{ boxShadow: "0px 16px 60px 0px #1F2A4A0D" }}
            >
              <SettingToFlashLine className="absolute left-full top-1/2" />
              <SettingIcon className="w-6 h-6 text-primary size-7.5" />
            </div>

            <div
              className="relative size-17.5 bg-white rounded-full flex items-center justify-center"
              style={{ boxShadow: "0px 16px 60px 0px #1F2A4A0D" }}
            >
              <CodeToFlashLine className="absolute left-full bottom-1/2" />
              <CodingIcon className="w-6 h-6 text-primary size-7.5" />
            </div>
          </div>

          {/* Center flash icon */}
          <div className="size-[248px] flex justify-center items-center relative">
            <div className="absolute flex gap-17.5 -top-10">
              <FlashTopLeftLine />
              <FlashTopRightLine />
            </div>
            <div className="size-42.5 rounded-full flex items-center justify-center bg-white/70">
              <div
                className="size-26.5 rounded-full bg-white flex items-center justify-center"
                style={{ boxShadow: "0px 24px 172px 0px #1F2A4A5E" }}
              >
                <FlashIcon className="size-10" />
              </div>
            </div>
          </div>

          {/* Right icons */}
          <div className="flex flex-col gap-17.5 relative">
            <div
              className="relative size-17.5 bg-white rounded-full flex items-center justify-center"
              style={{ boxShadow: "0px 16px 60px 0px #1F2A4A0D" }}
            >
              <DbToFlashLine className="absolute right-full top-1/2" />
              <DatabaseIcon className="w-6 h-6 text-primary size-7.5" />
            </div>

            <div
              className="relative size-17.5 bg-white rounded-full flex items-center justify-center"
              style={{ boxShadow: "0px 16px 60px 0px #1F2A4A0D" }}
            >
              <WalletToFlashLine className="absolute right-full bottom-1/2" />
              <WalletIcon className="w-6 h-6 text-primary size-7.5" />
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </LendersCard>
);

/*Card 3*/
const DataCard = () => (
  <LendersCard className="p-15 border-t border-r overflow-hidden">
    <div className="flex flex-col gap-6 text-start">
      <CardHeader
        cardTitle="Driven by Data"
        icon={<AnalyticsIcon className="size-9.5" />}
      />

      <CardDescription>
        Our data-driven approach equips collection managers with insights
        <br /> to make informed & actionable decisions
      </CardDescription>
    </div>

    <CardContent className="relative overflow-visible flex items-center justify-center p-0 pt-10 pb-14 gap-6">
      <div>
        <img
          src={HeroStatsImage}
          alt="hero-stats"
          className="h-[358px] object-contain rounded-4xl"
          style={{
            boxShadow: "0px 20px 170px 0px #1F354A2E",
          }}
        />
      </div>

      <div className="flex flex-col justify-center gap-5">
        <div>
          <img
            src={OperationalHealthImage}
            className="h-[220px]"
            alt=""
            style={{
              boxShadow: "0px 40px 140px 0px #1F354A14",
            }}
          />
        </div>

        <div
          className="h-20 w-41.5 border-2 border-dashed border-gradient-start rounded-2xl flex justify-center items-center"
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
    <LendersCard className="border-t pt-15 pl-15 pr-0">
      <CardHeader
        cardTitle="Discover Agency Partners"
        icon={<DiscoverIcon className="size-9.5" />}
      />

      <CardDescription className="text-start">
        Discover top-performing, tech-driven agencies designed to
        <br /> deliver results with minimal overhead.
      </CardDescription>

      <CardContent className="grow border flex justify-center items-center">
        <div className="relative">
          <img
            src={ServicesImage}
            alt=""
            className="h-[318px] rounded-4xl rotate-3"
            style={{
              boxShadow: "0px 40px 140px 0px #1F354A26",
            }}
          />

          <div className="absolute z-10 -right-1/3 -rotate-8 -bottom-6">
            <img className="h-27" src={ServiceEnquiryImage} alt="" />
          </div>
        </div>
      </CardContent>
    </LendersCard>
  );
};

const FeatureSection = () => {
  return (
    <section className="mt-30 mx-auto">
      <Container className="space-y-15">
        <SectionHeader subTitle="For Lenders">
          We're changing the game with one
          <br /> complete agency management tool
        </SectionHeader>

        <div className="relative max-w-fit mx-auto">
          <div
            className="absolute left-1/2 -translate-x-1/2 w-[80%] h-[200px] -bottom-8 -z-10 rounded-full"
            style={{
              background: "radial-gradient(ellipse, #D4CEF9 0%",
              filter: "blur(145px)",
            }}
          />

          <div className="grid grid-cols-2">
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
