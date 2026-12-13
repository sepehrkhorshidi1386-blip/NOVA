import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import Products from "../pages/Shop/products/Products";
import Product from "../pages/Shop/product/Product";
import About from "../pages/About/About";

const Router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "shop",
        Component: Shop,
        children: [
          {
            index: true,
            Component: Products,
          },
          {
            path: "product/:id",
            Component: Product,
          },
        ],
      },
      {
        path: "product/:id",
        Component: Product,
      },
      {
        path: "about",
        Component: About,
      },
    ],
  },
]);

export default Router;
