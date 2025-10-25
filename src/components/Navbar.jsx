import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";
import { toast } from "react-hot-toast";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success("Logged out successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Logout failed!");
      console.error(err);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md transition font-medium ${
      isActive ? "bg-gray-300 text-indigo-600" : "text-white hover:bg-gray-500"
    }`;

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 sticky top-0 x-50">
      <div className="w-11/12 mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl">
          SkillSwap
        </Link>

        {/* Center Menu */}
        <div className="hidden md:flex space-x-3 mx-auto">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/my-profile" className={navLinkClass}>
            My Profile
          </NavLink>
        </div>

        {/* User actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <img
                src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                alt={user.displayName || "user"}
                className="w-8 h-8 rounded-full border"
                title={user.displayName || "No Name"}
              />
              <button
                onClick={handleLogout}
                className="bg-white text-indigo-600 px-3 py-1 rounded-md hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-white text-indigo-600 px-4 py-1 rounded-md hover:bg-gray-200 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="border border-white px-4 py-1 rounded-md hover:bg-indigo-700 transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2 px-3 pb-3">
          <NavLink
            to="/"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/my-profile"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            My Profile
          </NavLink>
          {user ? (
            <div className="flex items-center gap-2">
              <img
                src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                alt={user.displayName || "user"}
                className="w-8 h-8 rounded-full border"
                title={user.displayName || "No Name"}
              />
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="bg-white text-indigo-600 px-3 py-1 rounded-md hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="block bg-white text-indigo-600 px-4 py-2 rounded-md hover:bg-gray-200 transition"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="block border border-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
                onClick={() => setIsOpen(false)}
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
