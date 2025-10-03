// src/components/ItemForm.jsx
/* eslint-disable no-unused-vars */


import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { ListContext } from "../context/ListContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { FaPlusCircle } from "react-icons/fa";

const ItemForm = () => {
  const { items, setItems, category } = useContext(ListContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (!data.name || !data.price) {
      toast.error("Please fill all fields!");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: data.name,
      price: parseFloat(data.price),
      category,
    };

    setItems([...items, newItem]);
    toast.success(`${data.name} added to list!`);
    reset();
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-center bg-white p-4 rounded-xl shadow-md"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Item Name */}
      <input
        type="text"
        placeholder="Enter item name"
        {...register("name", { required: true })}
        className="w-full md:w-1/3 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 text-lg"
      />
      {errors.name && (
        <p className="text-red-500 text-sm">Item name is required</p>
      )}

      {/* Price */}
      <input
        type="number"
        step="0.01"
        placeholder="Enter price"
        {...register("price", { required: true })}
        className="w-full md:w-1/3 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
      />
      {errors.price && (
        <p className="text-red-500 text-sm">Price is required</p>
      )}

      {/* Submit Button */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center text-lg gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-5 py-2 rounded-lg shadow-md hover:opacity-90 transition"
      >
        <FaPlusCircle /> Add Item
      </motion.button>
    </motion.form>
  );
};

export default ItemForm;
