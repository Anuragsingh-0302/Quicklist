// src/components/ItemList.jsx
/* eslint-disable no-unused-vars */


import React, { useContext } from "react";
import { ListContext } from "../context/ListContext";
import { motion } from "framer-motion";
import { FaTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const ItemList = () => {
  const { items, setItems } = useContext(ListContext);

  // Delete item function
  const handleDelete = (id, name) => {
    setItems(items.filter((item) => item.id !== id));
    toast.info(`${name} removed from list`);
  };

  // Total calculation
  const totalItems = items.length;
  const totalCost = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mt-6">
      {/* Item Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="flex justify-between items-center p-4 bg-yellow-100 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
            whileHover={{ scale: 1.03 }}
          >
            <div>
              <h3 className="font-semibold text-xl">{item.name}</h3>
              <p className="text-blue-700">₹ {item.price.toFixed(2)}</p>
              <span className="text-xs text-gray-800 italic">
                {item.category}
              </span>
            </div>
            <motion.button
              onClick={() => handleDelete(item.id, item.name)}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrashAlt size={18} />
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Totals */}
      {items.length > 0 && (
        <motion.div
          className="mt-6 p-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-bold">Summary</h2>
          <p>Total Items: {totalItems}</p>
          <p>Total Cost: ₹ {totalCost.toFixed(2)}</p>
        </motion.div>
      )}
    </div>
  );
};

export default ItemList;
