// import React, { lazy } from "react";
// const Header = lazy(() => import("headerHost/Header"));

// const App = () => {
//   return (
//       <div>
//         <Header />
//         <div
//           style={{ padding: "20px", textAlign: "center", background: "#e3f2fd" }}
//         >
//           <h2>🏠 Container App</h2>
//           <p>Main app - Port 3000</p>
//         </div>
//       </div>
//   );
// };

// export default App;

import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
const MainApp = lazy(() => import('./components/Main'));
const Layout = lazy(() => import("./components/Layout"));


const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    path: '/home',
                    element: <Suspense fallback={<div>Loading Main App...</div>}>
                        <MainApp />
                    </Suspense>
                },
                // {
                //     path: '/product-lists',
                //     element: <Suspense fallback={<div>Loading products...</div>}>
                //         <ProductList title="Product section"/>
                //     </Suspense>
                // },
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