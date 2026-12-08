
import { useState } from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import {
  Link,
  NavLink,
} from "react-router-dom";

import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Restaurants", path: "/restaurants" },
    { name: "Categories", path: "/categories" },
    { name: "Offers", path: "/offers" },
    { name: "Orders", path: "/orders" },
  ];

  const linkStyle = ({ isActive }) =>
    `transition font-medium ${
      isActive
        ? "text-orange-500"
        : "text-gray-700 hover:text-orange-500"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-xl">
            🍔
          </div>
          <h1 className="text-2xl font-bold text-orange-500">
            QuickBite
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          <div className="hidden xl:flex items-center gap-2 text-gray-600">
            <FaMapMarkerAlt className="text-orange-500" />
            <span className="text-sm">Nagpur</span>
          </div>

          <Link to="/search" aria-label="Search">
            <FaSearch className="text-xl hover:text-orange-500 transition" />
          </Link>

          <Link
            to="/cart"
            className="relative"
            aria-label={`Cart, ${totalItems} items`}
          >
            <FaShoppingCart className="text-2xl hover:text-orange-500 transition" />

            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link to="/profile" aria-label="Profile">
            <FaUser className="text-xl hover:text-orange-500 transition" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-xl text-gray-700"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
