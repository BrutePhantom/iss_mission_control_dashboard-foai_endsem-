import React from "react";
import ReactDOM from "react-dom/client";
import "leaflet/dist/leaflet.css";
import "react-toastify/dist/ReactToastify.css";
import "./styles/themes.css";
import "./styles/dashboard.css";
import "./styles/news.css";
import "./styles/chatbot.css";
import "./styles/responsive.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
