import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Footer from "./Footer";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <Footer />
    </StrictMode>
  );
}