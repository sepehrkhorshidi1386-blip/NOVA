import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";

const About = () => {
  return (
    <div className="pt-32 px-4 sm:px-6 lg:px-10 max-w-3xl mx-auto mb-16 text-center">
      <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-3">
        About Us
      </p>

      <h1 className="font-heading text-3xl sm:text-4xl text-text mb-6">
        The Story Behind NOVA
      </h1>

      <p className="font-body text-sm sm:text-base text-gray-500 leading-7 mb-5">
        NOVA is a small brand with a simple idea: everyday essentials, made
        well. We design bags, shoes and accessories that are built to last —
        with honest materials and clean, timeless shapes.
      </p>

      <p className="font-body text-sm sm:text-base text-gray-500 leading-7 mb-10">
        Everything you see here is chosen with care, so you can buy less and
        choose better.
      </p>

      <Link
        to="/shop"
        className="inline-flex items-center gap-2 rounded-xl bg-primary text-beige px-6 py-3 text-sm font-body
        hover:bg-dark-brown transition-colors duration-300"
      >
        Explore Our Shop
        <FaArrowRight size={14} />
      </Link>
    </div>
  );
};

export default About;
