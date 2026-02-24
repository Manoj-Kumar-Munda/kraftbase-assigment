import { useState } from "react";
import { Menu, X } from "lucide-react";
import FlashIcon from "../assets/flash.svg?react";
import Button from "./button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="max-w-6xl mx-auto bg-white/20 rounded-[36px] border border-black/10 p-1.5 backdrop-blur-2xl">
      <div className="nav-shadow bg-white/10 rounded-4xl p-4.5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <FlashIcon />
            <span className="text-lg font-semibold">Collectedge</span>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-lg">
            <a href="#" className="text-black font-bold">
              Home
            </a>
            <a href="#" className="text-muted font-light">
              For Lenders
            </a>
            <a href="#" className="text-muted font-light">
              For Collection Agencies
            </a>
          </nav>

          <Button className="py-1 hidden lg:flex">Get in touch</Button>

          {/* hamburgur icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-80 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-4 text-lg border-t border-black/10 pt-4">
            <a href="#" className="text-black font-bold text-left">
              Home
            </a>
            <a href="#" className="text-muted font-light text-left">
              For Lenders
            </a>
            <a href="#" className="text-muted font-light text-left">
              For Collection Agencies
            </a>
          </nav>
          <div className="mt-4">
            <Button className="py-1 w-full">Get in touch</Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
