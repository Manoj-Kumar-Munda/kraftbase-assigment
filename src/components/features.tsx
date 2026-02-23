import Container from "./container";
import SectionHeader from "./section-heading";
import LendersCard from "./lenders-card";
import UserCard1 from "../assets/user-1.png";
import UserCard2 from "../assets/user-3.png";
import UserCard3 from "../assets/user-4.png";

const FeatureSection = () => {
  return (
    <section className="mt-30 mx-auto">
      <Container className="space-y-15">
        <SectionHeader subTitle="For Lenders">
          We're changing the game with one
          <br /> complete agency management tool
        </SectionHeader>

        <div className="grid grid-cols-2 max-w-fit mx-auto">
          <LendersCard
            cardTitle="Intuitive & Agent Focused"
            cardDescription="Our tool is designed with agencies & collection managers in mind,"
            className="pl-15 pr-15 border-t border-r "
          >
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
          </LendersCard>
        </div>
      </Container>
    </section>
  );
};

export default FeatureSection;
