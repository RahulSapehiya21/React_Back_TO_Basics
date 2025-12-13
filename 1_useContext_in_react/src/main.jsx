import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AppProvider } from "./context/AppContext.jsx";

createRoot(document.getElementById("root")).render(

  // once the App is wrapped with the AppProvider the app becomes its child component which can use its value / states 
  <AppProvider>
    <App />
  </AppProvider>
);
