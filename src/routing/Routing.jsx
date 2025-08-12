import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainBody from "../layout/MainBody";
import Prac from "../layout/Prac";
// const Homepage = lazy(() => import("../components/pages/homePages/HomePage"));

const Routing = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={"<Loader />"}>
        <MainBody />
      </Suspense>
    ),
    // errorElement: (
    //   <Suspense fallback={<Loader />}>
    //     <ErrorBoundary />
    //   </Suspense>
    // ), // Handles any errors in route tree
    children: [
      { index: true, element: <Home /> },
      { path: "Prac", element: <Prac /> },
    ],
  },
  {
    path: "*",
    element: "<Page404 />",
  },
]);

export default Routing;
