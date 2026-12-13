const BASE_URL = "https://nova-o3wd.onrender.com";

export const getProducts = async (signal) => {
  const req = await fetch(`${BASE_URL}/products`, { signal });
  if (!req.ok) throw new Error("Failed to fetch products");
  return req.json();
};

export const getProduct = async (id, signal) => {
  const req = await fetch(`${BASE_URL}/products/${id}`, { signal });
  if (!req.ok) throw new Error("Failed to fetch product");
  return req.json();
};

export default BASE_URL;
