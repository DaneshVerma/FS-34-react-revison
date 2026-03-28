import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout.jsx";
import Home from "../screens/Home.jsx";
import Details from "../components/Details.jsx";
import Child1 from "../components/Child1.jsx";
import { fetchData } from "../api/api.js";
import Loding from "../components/Loding.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: ":name",
        element: <Details />,
      },
      {
        path: "product",
        loader: fetchData,
        HydrateFallback: () => <Loding />,
        element: <Child1 />,
      },
    ],
  },
]);

export default router;
