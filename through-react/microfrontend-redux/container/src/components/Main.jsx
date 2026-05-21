import React from "react";
import { useStore } from "container/store";

const Main = () => {
  const parentState = useStore();
  console.log("Main Container Parent State:", parentState);
  return (
    <div
      style={{ padding: "20px", textAlign: "center", background: "#e3f2fd" }}
    >
      <h2>🏠 Container App</h2>
      <p>Main app - Port 3000</p>
    </div>
  );
};

export default Main;
