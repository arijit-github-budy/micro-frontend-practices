import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ProductList from "./ProductList";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <ProductList />
    </StrictMode>
  );
}