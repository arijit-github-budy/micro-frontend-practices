import React, { lazy, useContext, Suspense } from "react";
import { Outlet } from "react-router-dom";
const Header = lazy(() => import("headerHost/Header"));

const Layout = () => {
  return (
    <>
      <Suspense fallback={<div>Loading Header...</div>}>
        <Header />
      </Suspense>
      <Outlet />
    </>
  );
};

export default Layout;
