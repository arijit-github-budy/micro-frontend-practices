import React, { lazy, useContext, Suspense } from "react";
import { Outlet } from "react-router-dom";
const Header = lazy(() => import("header/Header"));
const Footer = lazy(() => import("footer/Footer"));
import { useParentContext } from "container/context";

const Layout = () => {
  const contextData = useParentContext();
  console.log("Layout context data", contextData);
  return (
    <>
      <Suspense fallback={<div>Loading Header...</div>}>
        <Header />
      </Suspense>

      <Outlet />
      <Suspense fallback={<div>Loading Footer...</div>}>
        <Footer />
      </Suspense>
    </>
  );
};

export default Layout;
