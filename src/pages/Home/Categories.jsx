import bag from "/images/category/bags.png";
import shoe from "/images/category/shoes.png";
import cloth from "/images/category/clothes.png";
import accessories from "/images/category/accessories.png";
import hats from "/images/category/hats.png";
import trousers from "/images/category/trousers.png";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router";

const Categories = () => {
  return (
    <>
      <div className="w-full h-17 flex items-center justify-between">
        <h1 className="font-heading text-text text-3xl ml-7.5">
          Shop by Category
        </h1>
        <Link
          to={"/shop"}
          className="mr-2 flex items-center gap-2 cursor-pointer text-sm font-body hover:underline"
        >
          view All <FaArrowRight />
        </Link>
      </div>

      <div className="w-full flex  justify-center items-center flex-wrap gap-4 ">
        <Link to="/shop?category=Bags" className="catego group">
          <img src={bag} alt="Bags" className="imgh" />
          <p className="font-body text-xl ">Bags</p>
        </Link>

        <Link to="/shop?category=Shoes" className="catego group">
          <img src={shoe} alt="Shoes" className="imgh" />
          <p className="font-body text-xl ">Shoes</p>
        </Link>

        <Link to="/shop?category=Accessories" className="catego group">
          <img src={accessories} alt="Accessories" className="imgh" />
          <p className="font-body text-xl ">Accessories</p>
        </Link>

        <Link to="/shop?category=accessories" className="catego group">
          <img src={hats} alt="Hats" className="imgh" />
          <p className="font-body text-xl ">Hats</p>
        </Link>

        <Link to="/shop?category=clothes" className="catego group">
          <img src={cloth} alt="Clothes" className="imgh" />
          <p className="font-body text-xl ">Clothes</p>
        </Link>

        <Link to="/shop?category=clothes" className="catego group">
          <img
            src={trousers}
            alt="Trousers"
            className="imgh group-hover:scale-125"
          />
          <p className="font-body text-xl ">Trousers</p>
        </Link>
      </div>
    </>
  );
};

export default Categories;
