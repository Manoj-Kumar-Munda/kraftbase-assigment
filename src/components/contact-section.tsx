import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Button from "./button";
import Container from "./container";
import SectionHeader from "./section-heading";

import FlashIcon from "../assets/flash.svg?react";
import BodyText from "./body-text";

const ContactSection = () => {
  return (
    <section className="mt-24 sm:mt-45 overflow-x-hidden w-full">
      <Container className="flex flex-col items-center gap-6 sm:gap-12.5">
        <div className="size-30 rounded-full inline-flex items-center justify-center border-white border-5">
          <FlashIcon className="size-10" />
        </div>
        <div className="flex flex-col gap-4 sm:ap-6 items-center">
          <SectionHeader subTitle="Contact Us">
            We also need to have contact
            <br /> form on the website
          </SectionHeader>

          <BodyText className="text-center">
            Lorem Ipsum is simply dummy text of the printing and
            <br className="hidden sm:block" /> typesetting industry. Lorem Ipsum
            has been the industry's
          </BodyText>

          <Button variant="primary" className="mt-4">
            Get Started
            <ArrowUpRight />
          </Button>
        </div>
      </Container>

      <footer className="mt-20 sm:mt-45 w-full">
        <Container>
          <div className="border-b-2 border-black/10 pt-16 pb-10">
            <div className="flex flex-col md:grid md:grid-cols-3 gap-10 md:gap-10 text-start">
              <div className="flex flex-col items-center md:items-center text-center order-1 md:order-2">
                <div className="flex items-center gap-2 mb-6 md:mb-9">
                  <FlashIcon className="size-6" />
                  <span className="text-xl font-bold">Collectedge</span>
                </div>
                <BodyText className="text-center sm:text-nowrap" size="small">
                  Our tool is designed with agencies & collection managers in
                  mind,
                  <br className="hidden sm:block" /> ensuring user-friendly
                  experience tailored to their needs
                </BodyText>
              </div>

              <div className="flex flex-col gap-6 sm:gap-10 w-full md:contents order-2 md:order-1">
                <div className="md:order-1 w-full">
                  <h4 className="text-xl font-semibold mb-4 md:mb-9">
                    Navigation
                  </h4>
                  <div className="flex gap-2 flex-col md:gap-3.5">
                    <BodyText
                      className="text-[13px] md:text-base leading-tight md:leading-normal"
                      size="small"
                    >
                      Home
                    </BodyText>
                    <BodyText
                      className="text-[13px] md:text-base leading-tight md:leading-normal"
                      size="small"
                    >
                      For Lenders
                    </BodyText>
                    <BodyText
                      className="text-[13px] md:text-base leading-tight md:leading-normal"
                      size="small"
                    >
                      For Collection Agencies
                    </BodyText>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end text-start md:order-3 w-full">
                  <div>
                    <h4 className="text-xl font-bold mb-4 md:mb-9">Contact</h4>
                    <ul className="flex flex-col space-y-3.5">
                      <li className="flex items-center gap-2.5 md:gap-3">
                        <Mail className="size-4 md:size-5 text-muted shrink-0 mt-0.5 md:mt-0" />
                        <BodyText
                          className="text-start md:text-center text-wrap md:text-nowrap break-all sm:break-normal text-[13px] md:text-base leading-tight md:leading-normal"
                          size="small"
                        >
                          info@letsdial.com
                        </BodyText>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <MapPin className="size-4 md:size-5 text-muted shrink-0 mt-0.5 md:mt-1" />
                        <BodyText
                          className="text-start text-wrap md:text-nowrap text-sm md:text-base leading-tight md:leading-normal"
                          size="small"
                        >
                          Lorem Ipsum is simply dummy
                          <br className="hidden md:block" /> text of the
                          printing
                        </BodyText>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="py-8 text-center">
            <p className="text-lg text-muted">
              © 2024, Lorem Ipsum is simply dummy
            </p>
          </div>
        </Container>
      </footer>
    </section>
  );
};

export default ContactSection;
