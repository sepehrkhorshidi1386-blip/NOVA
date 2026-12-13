
import { LiaShippingFastSolid } from "react-icons/lia";
import { IoClose, IoMenuOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { RiAccountCircleLine } from "react-icons/ri";
import { LuShoppingBasket } from "react-icons/lu";
import { useState } from "react";
import Menu from "./Menu";
import { Link } from "react-router";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const CloseM = () => {
    setIsOpen(false);
  };

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <div className="w-full h-8 bg-primary flex items-center justify-between px-3 sm:px-6 lg:px-10">
        <div className="flex items-center">
          <p className="flex items-center text-xs text-cream whitespace-nowrap">
            <LiaShippingFastSolid size={20} className="mr-2" />
            Free shipping around
          </p>
        </div>

        <div className="flex items-center text-xs text-cream gap-2 sm:gap-4">
          <button className="cursor-pointer whitespace-nowrap">
            Track Orders
          </button>
          <span>|</span>
          <button className="cursor-pointer">Help</button>
        </div>
      </div>

      <div className="w-full h-16 sm:h-12 bg-H-cream px-3 sm:px-6 lg:px-10">
        <div className="relative w-full h-full flex items-center justify-between">

          <div className="flex sm:hidden items-center w-1/3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <IoClose size={35} />
              ) : (
                <IoMenuOutline size={35} />
              )}
            </button>
          </div>

          <div className="w-1/3 flex justify-center sm:justify-start">
            <Link
              to="/"
              className="font-heading text-3xl sm:text-4xl font-bold text-left">
              NOVA
            </Link>
          </div>

          <nav className="hidden sm:flex items-center justify-center gap-6 lg:gap-10 font-body text-sm lg:text-base">
            <Link to="/shop" className="hover:text-accent transition-colors">
              Shop
            </Link>
            <Link to="/about" className="hover:text-accent transition-colors">
              About
            </Link>
            <a
              href="https://www.instagram.com/_its_sepehr"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent transition-colors">
              Our IG
            </a>
          </nav>

          <div className="w-1/3 flex justify-end">
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
              <button aria-label="Search" className="cursor-pointer">
                <IoIosSearch size={25} className="sm:size-7" />
              </button>

              <button aria-label="Account" className="cursor-pointer">
                <RiAccountCircleLine size={25} className="sm:size-7" />
              </button>

              <button aria-label="Basket" className="cursor-pointer">
                <LuShoppingBasket size={25} className="sm:size-7" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 top-24 bg-black/20 backdrop-blur-xs z-5 sm:hidden"
          onClick={CloseM}
        />
      )}
      <div className="sm:hidden">
        <Menu open={isOpen} close={CloseM} />
      </div>
    </header>
  );
};

export default Header;
