import React, { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import Header from "./Header";
import "./style/style.css";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <Header />
    </StrictMode>
  );
}
