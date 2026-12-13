import {
  FaInstagram,
  FaPinterest,
  FaTelegram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const NewSletter = () => {
  return (
    <>
      <div className="w-full h-auto  mt-10 p-3 flex flex-col items-center justify-center gap-5 lg:h-60 lg:flex-row lg:gap-10">
        <div className="flex flex-col items-center text-center lg:text-start">
          <h1 className="font-heading">Join Our Newsletter</h1>
          <p className="text-sm">
            Be the first know about new arrivals and exclusive offers.
          </p>
        </div>
        <div className="flex gap-1 items-center">
          <input
            type="email"
            name="email"
            id=""
            placeholder="Nova@gmail.com"
            className="border rounded-md shadow-2xl p-2 w-45 sm:w-60 "
          />
          <button className="bg-primary text-cream px-6 py-2 rounded cursor-pointer">
            Subscribe
          </button>
        </div>
        <div className="w-65 flex justify-between items-center p-2">
          <FaInstagram size={27} className="cursor-pointer" />
          <FaTelegram size={27} className="cursor-pointer" />
          <FaPinterest size={27} className="cursor-pointer" />
          <FaXTwitter size={27} className="cursor-pointer" />
          <FaYoutube size={27} className="cursor-pointer" />
        </div>
      </div>
    </>
  );
};

export default NewSletter;
