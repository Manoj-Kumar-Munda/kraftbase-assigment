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

const FeatureSection = () => {
  return (
    <section className="mt-30 mx-auto">
      <Container className="space-y-15">
        <SectionHeader subTitle="For Lenders">
          We're changing the game with one
          <br /> complete agency management tool
        </SectionHeader>

        <div className="grid grid-cols-2 max-w-fit mx-auto">
          <IntuitiveCard />
          <CustomizableCard />
        </div>
      </Container>
    </section>
  );
};

export default FeatureSection;
