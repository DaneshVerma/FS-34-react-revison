import { Suspense, lazy } from "react";
const Navbar = lazy(() => import("../components/Navbar.jsx"));
import Footer from "../components/Footer.jsx";
import { Outlet } from "react-router";
const MainLayout = () => {
  return (
    <>
      <Suspense
        fallback={
          <div className='flex justify-center items-center h-screen bg-gray-500'>
            Loding ho raha hu...
          </div>
        }
      >
        <Navbar />
      </Suspense>
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
