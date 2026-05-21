import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import ErrorBoundary from "../ErrorBoundary";
const ProductList = lazy(() => import("products/ProductList"));
const MainApp = lazy(() => import('./components/Main'));
// const VueJsApp = lazy(() => import('./components/VueJs'));
// const NativeJsApp = lazy(() => import("./components/NativeJs"));
const Layout = lazy(() => import("./components/Layout"));
// const NotFound = lazy(() => import("notFound/NotFound"));


const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            errorElement: <Suspense fallback={<div>Loading Not Found APP...</div>}>
                
            </Suspense>,
            children: [
                {
                    path: '/',
                    element: <Suspense fallback={<div>Loading Main App...</div>}>
                        <MainApp />
                    </Suspense>
                },
                {
                    path: '/product-lists',
                    element: <Suspense fallback={<div>Loading products...</div>}>
                        <ProductList title="Product section"/>
                    </Suspense>
                }
                // {
                //     path: '/vue-js',
                //     element: <Suspense fallback={<div>Loading VUE APP...</div>}>
                //         <VueJsApp />
                //     </Suspense>
                // },
                // {
                //     path: '/native-js',
                //     element: <Suspense fallback={<div>Loading Native JS APP...</div>}>
                //         <NativeJsApp />
                //     </Suspense>
                // },
                // {
                //     path: "*",
                //     element: <Suspense fallback={<div>Loading Not Found APP...</div>}>
                //         <NotFound />
                //     </Suspense>
                // }
            ]
        }
    ]);

    return (
        <RouterProvider router={router}></RouterProvider>
    )
}

export default App;