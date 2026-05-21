import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css"
import { ParentContextProvider } from "container/context";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <ParentContextProvider>
        <App />
      </ParentContextProvider>
    </StrictMode>
  );
}