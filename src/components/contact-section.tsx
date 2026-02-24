import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Button from "./button";
import Container from "./container";
import SectionHeader from "./section-heading";

import FlashIcon from "../assets/flash.svg?react";

const ContactSection = () => {
  return (
    <section className="mt-45 overflow-x-hidden w-full">
      <Container className="flex flex-col items-center gap-12.5">
        <div className="size-30 rounded-full inline-flex items-center justify-center border-white border-5">
          <FlashIcon className="size-10" />
        </div>
        <div className="flex flex-col gap-6 items-center">
          <SectionHeader subTitle="Contact Us">
            We also need to have contact
            <br /> form on the website
          </SectionHeader>

          <p className="text-center text-2xl text-muted font-medium">
            Lorem Ipsum is simply dummy text of the printing and
            <br /> typesetting industry. Lorem Ipsum has been the industry's
          </p>

          <Button variant="primary" className="mt-4">
            Get Started
            <ArrowUpRight />
          </Button>
        </div>
      </Container>

      <footer className="mt-45 w-full">
        <Container>
          <div className="border-b-2 border-black/10 pt-16 pb-10">
            <div className="grid grid-cols-3 gap-10 text-start">
              <div>
                <h4 className="text-xl font-semibold mb-9">Navigation</h4>
                <ul className="space-y-3.5">
                  <li>
                    <a href="#" className="text-lg text-muted">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-lg text-muted">
                      For Lenders
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-lg text-muted">
                      For Collection Agencies
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center gap-2 mb-9">
                  <FlashIcon className="size-6" />
                  <span className="text-xl font-bold">Collectedge</span>
                </div>
                <p className="text-muted text-lg ">
                  Our tool is designed with agencies & collection managers in
                  mind,
                  <br /> ensuring user-friendly experience tailored to their
                  needs
                </p>
              </div>

              <div className="flex flex-col items-end text-start">
                <div>
                  <h4 className="text-xl font-bold mb-9">Contact</h4>
                  <ul className="space-y-3.5">
                    <li className="flex items-center gap-3">
                      <Mail className="size-5 text-muted shrink-0" />
                      <span className="text-lg text-muted ">
                        info@letsdial.com
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="size-5 text-muted shrink-0 mt-1" />
                      <span className="text-lg text-muted">
                        Lorem Ipsum is simply dummy
                        <br /> text of the printing
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className=" py-8 text-center">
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
