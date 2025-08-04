import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ToastContainer, toast } from "react-toastify";
import { MyContextProvider } from "./Context/MyContext.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <MyContextProvider>
      <App />
      <ToastContainer />
    </MyContextProvider>
  </>
);
