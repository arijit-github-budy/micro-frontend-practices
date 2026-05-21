import React from "react";
import { useParentContext } from "container/context";

const Main = () => {
  const parentState = useParentContext();
  console.log("Main Container Parent State:", parentState);
  return (
    <div
      style={{ padding: "20px", textAlign: "center", background: "#e3f2fd" }}
    >
      <h2>🏠 Container App</h2>
      <p>Main app - Port 3000</p>
      {/* <h2>Counter: {parentState.state.count}</h2>
      <button onClick={parentState.handleInc}>Inc</button>
      <button onClick={parentState.handleDec}>Dec</button>
      <button onClick={parentState.resetCount}>Reset</button> */}
    </div>
  );
};

export default Main;
