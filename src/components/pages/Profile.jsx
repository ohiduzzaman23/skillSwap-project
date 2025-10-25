import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";

const Profile = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen overflow-hidden">
        <p className="text-gray-500 text-lg">Loading user...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50 overflow-hidden">
      <div className="max-w-md w-full mx-auto p-6 bg-white shadow-lg rounded-xl text-center">
        <h2 className="text-3xl font-bold mb-6 text-indigo-600">My Profile</h2>

        <img
          src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
          alt="profile"
          className="w-24 h-24 mx-auto rounded-full mb-4 border-4 border-indigo-200 shadow-sm"
        />

        <p className="text-gray-700 mb-2">
          <span className="font-semibold">Name:</span>{" "}
          {user.displayName || "No name"}
        </p>
        <p className="text-gray-700 mb-6">
          <span className="font-semibold">Email:</span>{" "}
          {user.email || "No email"}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate("/update-profile")}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Update Profile
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
