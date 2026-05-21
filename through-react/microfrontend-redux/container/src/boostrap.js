import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StoreProvider } from "container/store";
import App from "./App";
import "./style.css"

const rootElement = document.getElementById("root");
if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
        <StrictMode>
            <StoreProvider>
                <App />
            </StoreProvider>
        </StrictMode>
    );
}