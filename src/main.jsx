import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ConceptProvider } from "./context/ConceptContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ConceptProvider>
      <App />
    </ConceptProvider>
  </BrowserRouter>
);
