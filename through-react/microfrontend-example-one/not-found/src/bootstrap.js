import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import NotFound from "./NotFound";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <NotFound />
    </StrictMode>
  );
}