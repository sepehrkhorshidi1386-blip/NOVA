import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { FaSpinner, FaArrowLeft } from "react-icons/fa6";
import { IoSearch, IoGridOutline, IoListOutline } from "react-icons/io5";
import { TbCategory } from "react-icons/tb";
import { getProducts } from "../../../api/products";

const SORTS = [
  { key: "default", label: "Default" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "name", label: "Name: A to Z" },
];

const Products = () => {
  const [state, setState] = useState({ loading: true, error: "", data: [] });
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const category = searchParams.get("category") || "all";
  const [sort, setSort] = useState("default");
  const [view, setView] = useState("grid");
  const [visible, setVisible] = useState(8);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const res = await getProducts(controller.signal);
        setState({ loading: false, error: "", data: res });
      } catch (error) {
        if (error.name !== "AbortError") {
          setState({ loading: false, error: error.message, data: [] });
        }
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const unique = [...new Set(state.data.map((p) => p.category))];
    return ["all", ...unique];
  }, [state.data]);

  const filtered = useMemo(() => {
    const cat = category.toLowerCase();
    let list = state.data.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "all" ||
          p.category.toLowerCase() === cat ||
          // also match plural/singular variants (e.g. "bags" <-> "bag")
          p.category.toLowerCase() === cat.replace(/s$/, "") ||
          p.category.toLowerCase() === cat + "s"),
    );

    if (sort === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [state.data, search, category, sort]);

  if (state.loading) {
    return (
      <div className="flex justify-center items-center pt-40 min-h-screen">
        <FaSpinner size={33} className="animate-spin text-primary" />
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="flex justify-center items-center pt-40 min-h-screen text-red-500">
        {state.error}
      </div>
    );
  }

  return (
    <div className="pt-32 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
      {/* Page Heading */}
      <div className="mb-10">
        <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">
          Our Collection
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl text-text mb-2">
          Shop All Products
        </h1>
        <p className="font-body text-sm text-gray-500">
          Showing {Math.min(visible, filtered.length)} of {filtered.length}{" "}
          products
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-8">
        {/* Search */}
        <div className="relative w-full lg:max-w-xs">
          <IoSearch
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-beige bg-white py-2.5 pl-10 pr-4 text-sm font-body text-text
            placeholder:text-gray-400 outline-none focus:border-accent transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          {/* Category */}
          <div className="relative">
            <TbCategory
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <select
              value={category}
              onChange={(e) => {
                if (e.target.value === "all") searchParams.delete("category");
                else searchParams.set("category", e.target.value);
                setSearchParams(searchParams, { replace: true });
              }}
              className="appearance-none rounded-xl border border-beige bg-white py-2.5 pl-10 pr-8 text-sm font-body text-text outline-none focus:border-accent cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="appearance-none rounded-xl border border-beige bg-white py-2.5 px-4 text-sm font-body text-text outline-none focus:border-accent cursor-pointer"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>

          {/* View toggle */}
          <div className="hidden sm:flex items-center rounded-xl border border-beige bg-white overflow-hidden">
            <button
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={`p-2.5 cursor-pointer transition-colors ${
                view === "grid" ? "text-primary bg-beige/50" : "text-gray-400"
              }`}
            >
              <IoGridOutline size={18} />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="List view"
              className={`p-2.5 cursor-pointer transition-colors ${
                view === "list" ? "text-primary bg-beige/50" : "text-gray-400"
              }`}
            >
              <IoListOutline size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Products */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-heading text-xl text-text mb-2">
            No products found
          </p>
          <p className="font-body text-sm text-gray-500">
            Try adjusting your search or filters.
          </p>
        </div>
      ) : (
        <div
          className={
            view === "grid"
              ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
              : "flex flex-col gap-4"
          }
        >
          {filtered.slice(0, visible).map((product) =>
            view === "grid" ? (
              /* ------- GRID CARD ------- */
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="overflow-hidden bg-beige aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col flex-1 p-4">
                  <p className="font-body text-[11px] uppercase tracking-wider text-accent">
                    {product.category}
                  </p>
                  <h3 className="font-body text-text text-sm font-medium truncate mt-1">
                    {product.name}
                  </h3>
                  <p className="font-body text-dark-brown font-semibold mt-2">
                    ${product.price}
                  </p>
                  <span className="mt-4 flex justify-center items-center rounded-xl bg-primary text-beige py-2 text-xs hover:bg-beige hover:text-text border border-transparent hover:border-primary transition-colors duration-300">
                    View Product
                  </span>
                </div>
              </Link>
            ) : (
              /* ------- LIST CARD ------- */
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group flex items-center gap-5 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 p-4"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl bg-beige overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <p className="font-body text-[11px] uppercase tracking-wider text-accent">
                    {product.category}
                  </p>
                  <h3 className="font-body text-text text-sm sm:text-base font-medium truncate">
                    {product.name}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-gray-500 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <p className="font-body text-dark-brown font-semibold">
                    ${product.price}
                  </p>
                  <span className="rounded-lg bg-primary text-beige px-3 py-1.5 text-xs hover:bg-beige hover:text-text border border-transparent hover:border-primary transition-colors duration-300">
                    View
                  </span>
                </div>
              </Link>
            ),
          )}
        </div>
      )}

      {/* Load More */}
      {visible < filtered.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisible((v) => v + 8)}
            className="flex items-center gap-2 rounded-xl bg-primary text-cream px-6 py-3 text-sm font-body
            hover:bg-dark-brown transition-colors duration-300 cursor-pointer"
          >
            Load More
            <FaArrowLeft size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
