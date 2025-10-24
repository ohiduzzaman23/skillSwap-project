import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const HomeLayout = () => {
  return (
    <div>
      <Navbar />

      {/* Main content */}
      <Outlet />

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-4 mt-10">
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
