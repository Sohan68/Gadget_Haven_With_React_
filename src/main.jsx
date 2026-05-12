import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Components/Root/Root";
import Error from "./Components/Error/Error";
import Home from "./Components/Home/Home";
import Statistics from "./Components/Statistics/Statistics";
import Dashboard from "./Components/Dashboard/Dashboard";
import Details from "./Components/Details/Details";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <Error></Error>,
    element: <Root></Root>,
    children: [
      {
        index: true,
        loader: () => fetch("/gadgets.json"),
        element: <Home></Home>,
      },
      {
        path: "/details/:id",
        loader: () => fetch("/gadgets.json"),
        element: <Details></Details>,
      },
      {
        path: "/Statistics",
        loader: () => fetch("/gadgets.json"),
        element: <Statistics></Statistics>,
      },
      {
        path: "/Dashboard",
        loader: () => fetch("/gadgets.json"),
        element: <Dashboard></Dashboard>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer />
  </StrictMode>,
);
