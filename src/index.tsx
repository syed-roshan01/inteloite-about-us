import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AboutUsPage } from "./screens/AboutUsPage";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <AboutUsPage />
  </StrictMode>,
);
