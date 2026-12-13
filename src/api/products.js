const BASE_URL = "";
export const getProducts = async (signal) => {
  const req = await fetch("/products.json", { signal });
  if (!req.ok) throw new Error("Failed to fetch products");
  const data = await req.json();
  return data.products;
};
export const getProduct = async (id, signal) => {
  const products = await getProducts(signal);
  const product = products.find((item) => item.id === String(id));
  if (!product) throw new Error("Product not found");
  return product;
};

export default BASE_URL;
