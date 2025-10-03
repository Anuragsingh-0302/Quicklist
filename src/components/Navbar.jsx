// src/components/Navbar.jsx

import React, { useContext } from "react";
import { ListContext } from "../context/ListContext";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  const { category, setCategory } = useContext(ListContext);

  return (
    <nav className="flex items-center justify-between bg-gradient-to-r from-green-400 to-blue-500 p-4 rounded-xl shadow-lg">
      {/* Logo */}
      <div className="flex items-center gap-2 text-white font-bold text-xl">
        <FaShoppingCart className="text-2xl" />
        QuickList
      </div>

      {/* Dropdown for Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-3 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all font-semibold"
      >
        <option value="Vegetables">Vegetables</option>
        <option value="Grocery">Grocery</option>
        <option value="Products">Products</option>
      </select>
    </nav>
  );
};

export default Navbar;
