import React from "react";
import("nativeJsAppHost/NativeJaApp");

const NativeJsApp = () => {
  return (
    <div class="container">
        <h2>Native JS micro-frontend 3004 par chal raha hai</h2>
      <div className="header_logo">
        <img id="logo" />
      </div>
      <div id="foodItems"></div>
    </div>
  );
};

export default NativeJsApp;
