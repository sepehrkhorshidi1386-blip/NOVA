import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { FaSpinner, FaStar, FaStarHalfStroke } from "react-icons/fa6";
import { IoChevronBack } from "react-icons/io5";
import { LuShoppingBasket } from "react-icons/lu";
import { getProduct, getProducts } from "../../../api/products";

const Product = () => {
  const { id } = useParams();

  const [state, setState] = useState({ loading: true, error: "", data: null });
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      setState({ loading: true, error: "", data: null });
      setQty(1);
      try {
        const res = await getProduct(id, controller.signal);
        setState({ loading: false, error: "", data: res });

        const all = await getProducts(controller.signal);
        setRelated(
          all.filter((p) => p.category === res.category && p.id !== res.id).slice(0, 4)
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          setState({ loading: false, error: error.message, data: null });
        }
      }
    };

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (state.loading) {
    return (
      <div className="flex justify-center items-center pt-40 min-h-screen">
        <FaSpinner size={33} className="animate-spin text-primary" />
      </div>
    );
  }

  if (state.error || !state.data) {
    return (
      <div className="flex flex-col justify-center items-center pt-40 min-h-screen gap-4">
        <p className="text-red-500 font-body">{state.error || "Product not found"}</p>
        <Link to="/shop" className="dokme flex items-center gap-1 text-primary text-sm">
          <IoChevronBack size={16} /> Back to Shop
        </Link>
      </div>
    );
  }

  const product = state.data;

  return (
    <div className="pt-32 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto mb-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-body text-xs sm:text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-accent transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span className="text-text truncate max-w-40">{product.name}</span>
      </nav>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Image */}
        <div className="relative rounded-2xl bg-beige overflow-hidden aspect-square">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <FaSpinner size={28} className="animate-spin text-primary/50" />
            </div>
          )}
          <img
            src={product.image}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-contain p-8 transition-opacity duration-500 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">
            {product.category}
          </p>

          <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl text-text">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-3 text-accent">
            <FaStar />
            <FaStar />
            <FaStarHalfStroke />
            <span className="font-body text-xs text-gray-500 ml-2">
              (128 reviews)
            </span>
          </div>

          <p className="font-heading text-3xl text-dark-brown font-semibold mt-5">
            ${product.price}
          </p>

          <p className="font-body text-sm sm:text-base text-gray-500 leading-7 mt-5">
            {product.description}
          </p>

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center rounded-xl border border-beige bg-white overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2.5 text-lg text-dark-brown hover:bg-beige/50 transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center font-body text-sm font-medium">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-2.5 text-lg text-dark-brown hover:bg-beige/50 transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              className="flex-1 flex justify-center items-center gap-2 rounded-xl bg-primary text-beige py-3 px-6
              font-body text-sm hover:bg-dark-brown transition-colors duration-300 cursor-pointer"
            >
              <LuShoppingBasket size={20} />
              Add to Cart
            </button>
          </div>

          {/* Meta info */}
          <div className="mt-8 border-t border-beige pt-6 flex flex-col gap-3 font-body text-sm text-gray-500">
            <p className="flex gap-2">
              <span className="text-text font-medium w-24">Category:</span>
              {product.category}
            </p>
            <p className="flex gap-2">
              <span className="text-text font-medium w-24">Availability:</span>
              <span className="text-green-700">In Stock</span>
            </p>
            <p className="flex gap-2">
              <span className="text-text font-medium w-24">Free Shipping:</span>
              On orders over $50
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl text-text">
              You May Also Like
            </h2>
            <Link
              to="/shop"
              className="flex items-center gap-1 font-body text-sm text-dark-brown hover:underline"
            >
              View All <IoChevronBack size={14} className="rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="overflow-hidden bg-beige aspect-square">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col p-4">
                  <h3 className="font-body text-text text-sm font-medium truncate">
                    {item.name}
                  </h3>
                  <p className="font-body text-dark-brown font-semibold mt-1">
                    ${item.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Product;
