import FlashIcon from "../assets/flash.svg?react";
import Button from "./button";

const Navbar = () => {
  return (
    <header className="max-w-6xl mx-auto bg-white/20 rounded-[36px] border border-black/10 p-1.5 backdrop-blur-2xl">
      <div className="flex justify-between items-center nav-shadow bg-white/10 rounded-4xl p-4.5">
        <div className="flex items-center gap-2">
          <FlashIcon />
          <span className="text-lg font-semibold">Collectedge</span>
        </div>
        <nav className="flex items-center gap-6 text-lg">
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

        <Button className="py-1">Get in touch</Button>
      </div>
    </header>
  );
};

export default Navbar;
