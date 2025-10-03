// src/context/ListProvider.jsx

import React, { useState } from "react";
import { ListContext } from "./ListContext";

export const ListProvider = ({ children }) => {
  const [category, setCategory] = useState("Vegetables");
  const [items, setItems] = useState([]);

  return (
    <ListContext.Provider value={{ category, setCategory, items, setItems }}>
      {children}
    </ListContext.Provider>
  );
};
