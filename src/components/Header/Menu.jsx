import { Link } from "react-router";
import img from "../../../src/assets/images/Logo.png";

const Menu = ({ open, close }) => {
  return (
    <div
      className={`w-2/4 sm:w-2/5 max-w-xs h-[calc(100vh-6rem)] bg-accent flex z-10 absolute top-full transition-all duration-300 rounded-r-xl shadow-2xl md:hidden ${
        open ? "left-0" : "-left-100"
      }`}
    >
      <nav className="flex flex-col mt-20 items-center gap-5 text-xl sm:text-2xl w-full">
        <Link to="/">
          <img src={img} className="cursor-pointer w-65" onClick={close} alt="logo" />
        </Link>

        <Link to="/" className="dokme" onClick={close}>
          Home
        </Link>
        <Link to="/shop" className="dokme" onClick={close}>
          Shop
        </Link>
        <Link to="/about" className="dokme" onClick={close}>
          About
        </Link>
      </nav>
    </div>
  );
};

export default Menu;
