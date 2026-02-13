import { useState } from "react";
import Secondarybar from "../components/Secondarybar";
import Topbar from "../components/Topbar";
import CartDrawer from "../components/cart/CartDrawer";

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((prev) => {
      return !prev;
    });
    console.log("Cart toggled");
  };

  return (
    <nav className="w-full">
      <Topbar toggleCart={toggleCart} />
      <Secondarybar />
      <CartDrawer isCartOpen={isCartOpen} toggleCart={toggleCart} />
    </nav>
  );
};

export default Navbar;
