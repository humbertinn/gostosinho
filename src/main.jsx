import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import ApiExercicio1 from "./COMPONENTS/ApiExercicio1.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ApiExercicio1 />
  </StrictMode>,
);
