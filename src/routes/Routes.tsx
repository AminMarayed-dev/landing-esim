import { Layout } from "@/layouts/Layout";
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

// pages
const HomePage = lazy(() => import("@/pages/HomePage"));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
    ],
  },
]);
