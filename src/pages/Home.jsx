// src/pages/Home.jsx

import React from "react";
import Navbar from "../components/Navbar";
import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";
import PDFExportButton from "../components/PDFExportButton";

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <Navbar />
      <div id="my-list" className="mt-6">
        <ItemForm />
        <ItemList />
      </div>
      <div className="mt-6 flex justify-center">
        <PDFExportButton />
      </div>
    </div>
  );
};

export default Home;
