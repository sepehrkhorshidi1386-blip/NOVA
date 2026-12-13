import { LiaShippingFastSolid } from "react-icons/lia";
import {
  FaInstagram,
  FaTelegram,
  FaPinterest,
  FaX,
  FaYoutube,
} from "react-icons/fa6";
import { LuShoppingBasket } from "react-icons/lu";

const Footer = () => {
  return (
    <footer className="w-full bg-dark-brown text-cream mt-30">
      <div className="w-full border-b border-cream/10">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <LiaShippingFastSolid size={32} className="text-accent shrink-0" />
            <div>
              <p className="font-semibold text-sm">Free Shipping</p>
              <p className="text-xs text-cream/60">On orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LuShoppingBasket size={32} className="text-accent shrink-0" />
            <div>
              <p className="font-semibold text-sm">Easy Returns</p>
              <p className="text-xs text-cream/60">30 days return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LuShoppingBasket size={32} className="text-accent shrink-0" />
            <div>
              <p className="font-semibold text-sm">Secure Payment</p>
              <p className="text-xs text-cream/60">100% protected checkout</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LuShoppingBasket size={32} className="text-accent shrink-0" />
            <div>
              <p className="font-semibold text-sm">24/7 Support</p>
              <p className="text-xs text-cream/60">Dedicated help center</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-3xl font-bold">NOVA</p>
          <p className="text-sm text-cream/60 leading-6">
            Discover timeless pieces crafted for your everyday elegance. Quality
            you can feel, style you can trust.
          </p>
          <div className="flex gap-4 text-cream/80 mt-2">
            <FaInstagram
              size={22}
              className="cursor-pointer hover:text-accent transition-colors"
            />
            <FaTelegram
              size={22}
              className="cursor-pointer hover:text-accent transition-colors"
            />
            <FaPinterest
              size={22}
              className="cursor-pointer hover:text-accent transition-colors"
            />
            <FaX
              size={22}
              className="cursor-pointer hover:text-accent transition-colors"
            />
            <FaYoutube
              size={22}
              className="cursor-pointer hover:text-accent transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-lg font-semibold">Shop</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-cream/60">
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                New Arrivals
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Best Sellers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Categories
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Sale
              </a>
            </li>
          </ul>
        </div>


        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-lg font-semibold">Support</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-cream/60">
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Track Orders
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Shipping &amp; Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream/50">
            Sepehr
          </p>
          <div className="flex gap-5 text-xs text-cream/50">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
