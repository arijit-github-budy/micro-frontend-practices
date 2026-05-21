import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ParentContextProvider } from "container/store";
import App from "./App";
import "./style.css"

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