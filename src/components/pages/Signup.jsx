import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../../providers/AuthProvider";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const { createUser, updateUserProfile, signInWithGoogle } =
    useContext(AuthContext);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    // 🔹 Password validation
    if (password.length < 6)
      return setError("Password must be at least 6 characters");
    if (!/[A-Z]/.test(password))
      return setError("Password must contain an uppercase letter");
    if (!/[a-z]/.test(password))
      return setError("Password must contain a lowercase letter");

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, photo)
          .then(() => {
            toast.success("Signup Successful 🎉");
            navigate("/");
          })
          .catch((err) => setError(err.message));
      })
      .catch((err) => setError(err.message));
  };

  const handleGoogleSignup = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("Signed up with Google");
        navigate("/");
      })
      .catch(() => toast.error("Google Signup Failed"));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Signup</h2>

        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full border rounded-md p-2 mt-1"
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full border rounded-md p-2 mt-1"
            />
          </div>

          <div className="mb-3">
            <label>Photo URL</label>
            <input
              type="text"
              name="photo"
              className="w-full border rounded-md p-2 mt-1"
            />
          </div>

          <div className="mb-3 relative">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              className="w-full border rounded-md p-2 mt-1 pr-10"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 cursor-pointer text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-3 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>

        <div className="mt-6 text-center">
          <button
            onClick={handleGoogleSignup}
            className="border border-gray-300 rounded-md px-4 py-2 w-full hover:bg-gray-100 transition"
          >
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
