import { Link } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";
import banner from "/images/OffBanner/Baner.png";

const Offbanner = () => {
  return (
    <>
      <div className="w-full p-2">
        <div className="w-full h-100 relative overflow-hidden rounded-2xl shadow-xl">
          <img
            src={banner}
            alt="30% off sale banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-linear-to-r from-[#3a2a1d]/45 via-[#3a2a1d]/10 to-transparent" />

          <div className="absolute top-1/2 -translate-y-1/2 left-8 hidden md:block w-px h-40 bg-cream/30" />

          <div className="absolute inset-y-0 left-8 md:left-16 flex flex-col justify-center gap-3 max-w-xs md:max-w-md">
            <p className="font-body text-cream/90 tracking-[0.3em] text-xs uppercase">
              Limited Time Offer
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-cream leading-tight">
              Get 30% Off
            </h2>
            <p className="font-body text-cream/85 text-sm md:text-base leading-relaxed">
              Elevate your everyday look with our latest accessories, now at a
              special price.
            </p>
            <Link
              to={"/shop"}
              className="w-50 flex mt-2 rounded-4xl bg-dark-brown justify-center p-2 text-cream font-body hover:bg-[#5a3f28] transition-colors duration-300 group">
              Shop the Sale
              <FaArrowRightLong className="mt-1.5 ml-2 text-cream transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Offbanner;
