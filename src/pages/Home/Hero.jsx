
import { Link } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="relative w-full h-105 sm:h-112.5 lg:h-auto lg:aspect-8/3 mt-23 sm:mt-20 overflow-hidden bg-[#C8AD95]">
      <img
        src="/images/hero/hero2.png"
        alt="NOVA Fashion Collection"
        className="absolute inset-0 w-full h-full object-cover object-[70%_center] lg:object-center"/>

      <div className="absolute inset-y-0 left-0 lg:left-[24%] xl:left-[25%] z-10 flex items-center px-4 sm:px-8 lg:px-0">

        <div className="w-55 sm:w-70 lg:w-95 flex flex-col gap-2 sm:gap-3 -translate-y-8 sm:-translate-y-4 lg:translate-y-0">
          <p className="font-body text-xs sm:text-sm lg:text-base tracking-wider">
            NEW COLLECTION
          </p>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-6xl leading-tight">
            Elevate Your
            <br />
            Style
          </h1>

          <p className="font-body text-xs sm:text-sm lg:text-base leading-relaxed">
            Discover the latest trends in fashion, crafted for your unique
            style.
          </p>

          <Link
            to="/shop"
            className="w-fit flex items-center mt-2 sm:mt-3 rounded-full bg-dark-brown px-4 sm:px-6 py-2 sm:py-3 text-cream text-xs sm:text-sm lg:text-base hover:bg-[#5a3f28] transition-colors duration-300 group"
          >
            Shop the Collection
            <FaArrowRightLong className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Hero;
