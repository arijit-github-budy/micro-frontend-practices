import React, {lazy, useContext} from "react";
import { NavLink } from "react-router-dom";
import { useParentContext } from "container/context";

const Header = () => {
  const contextData = useParentContext();
  console.log("Header context data", contextData);
  return (
    <div
      style={{
        background: "#282c34",
        padding: "20px",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1>🎯 Ye Header Microfrontend Hai</h1>
      <p>Port 3001 pe chal raha hai</p>

      <nav>
        <ul className="nav">
          <li>
            <a
              href="/"
              // className={({ isActive }) => (isActive ? "active" : "inactive")}
            >Home</a>
          </li>
          <li>
            <a
              href="/product-lists"
              // className={({ isActive }) => (isActive ? "active" : "inactive")}
            >Products</a>
          </li>
          {/* <li>
            <a
              href="/vue-js"
              // className={({ isActive }) => (isActive ? "active" : "inactive")}
            >Vue App</a>
          </li>
          <li>
            <a
              href="/native-js"
              // className={({ isActive }) => (isActive ? "active" : "inactive")}
            >Native Js App</a>
          </li> */}
        </ul>
      </nav>
    </div>
  );
};

export default Header;
