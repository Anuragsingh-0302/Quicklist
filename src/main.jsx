import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ListProvider } from "./context/ListProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ListProvider>
    <App />
    <ToastContainer position="top-right" autoClose={2000} />
  </ListProvider>
);
