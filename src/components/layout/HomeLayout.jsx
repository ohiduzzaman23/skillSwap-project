import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";

const HomeLayout = () => {
  return (
    <div>
      <Navbar />

      {/* Main content */}
      <Outlet />

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-4 mt-10">
        <p className="text-gray-500 text-sm">
          © 2025 SkillSwap. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default HomeLayout;
