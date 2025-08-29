import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./Components/i18n";
import { StyleProvider } from "./AppContext/AppContext"
createRoot(document.getElementById("root")).render(
  <StyleProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </StyleProvider>
);
