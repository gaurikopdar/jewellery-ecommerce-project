import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "./styles/royal.css";

import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <PayPalScriptProvider
    options={{
      "client-id":
        "AaQd8QD3J2C3WbZVomCpztNk_oea52grYkk50y_o9WslTVnmXr89afIQ8xnfv2lR_Xr94hOMm-i3_HTf",
      currency: "USD",
    }}
  >
    <>
      <App />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </>
  </PayPalScriptProvider>
);

reportWebVitals();
