import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Grid, A11y } from "swiper/modules";
import { useEffect, useState } from "react";
import { FaArrowRight, FaSpinner } from "react-icons/fa6";
import { Link } from "react-router";

const NewArrivals = () => {
  const [products, setProducts] = useState({
    loading: true,
    error: "",
    data: [],
  });

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const req = await fetch("https://nova-o3wd.onrender.com/products", {
          signal: controller.signal,
        });

        if (!req.ok) {
          throw new Error("Failed to fetch products");
        }

        const res = await req.json();

        setProducts({
          loading: false,
          error: "",
          data: res,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          setProducts({
            loading: false,
            error: error.message,
            data: [],
          });
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  if (products.loading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <FaSpinner size={33} className="animate-spin text-primary" />
      </div>
    );
  }

  if (products.error) {
    return (
      <div className="flex justify-center items-center mt-20 text-red-500">
        {products.error}
      </div>
    );
  }


  return (
    <section className="mt-16 mb-5 px-4 sm:px-6 lg:px-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">
            Discover our latest
          </p>

          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl text-text">
            New Arrivals
          </h2>
        </div>

        <Link
          to="/shop"
          className="flex items-center gap-2 text-sm font-body text-dark-brown hover:underline"
        >
          View All
          <FaArrowRight className="text-xs" />
        </Link>
      </div>

      
      <Swiper
        modules={[Navigation, Grid, A11y]}
        navigation
        grid={{
          rows: 2,
          fill: "row",
        }}
        spaceBetween={18}
        slidesPerView={1.5}
        breakpoints={{
          480: {
            slidesPerView: 2.2,
            spaceBetween: 18,
          },
          768: {
            slidesPerView: 3.2,
            spaceBetween: 22,
          },
          1024: {
            slidesPerView: 4.2,
            spaceBetween: 24,
          },
        }}
        className="new-arrivals-slider"
      >
        {products.data.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
            <div
              className="group h-full flex flex-col overflow-hidden rounded-2xl
              bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <Link
                to={`/product/${product.id}`}
                className="block overflow-hidden bg-beige aspect-square"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4 sm:p-5
                  transition-transform duration-500 ease-in-out
                  group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-col flex-1 p-3 sm:p-4">
                <h3 className="font-body text-text text-sm sm:text-base font-medium truncate">
                  {product.name}
                </h3>

                <p className="font-body text-dark-brown font-semibold mt-2">
                  ${product.price}
                </p>

                <p className="font-body text-xs sm:text-sm text-gray-500 mt-2 line-clamp-2">
                  {product.description}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="mt-4 w-full flex justify-center items-center
                  rounded-xl bg-primary text-beige py-2.5 px-3 text-sm
                  hover:bg-beige hover:text-text transition-colors duration-300"
                >
                  Read More
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default NewArrivals;
