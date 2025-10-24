import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";

const Profile = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  // Logout function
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
      <div className="text-center mt-20">
        <p>Loading user...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-8 bg-white shadow mt-10 rounded-xl text-center">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <img
        src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
        alt="profile"
        className="w-24 h-24 mx-auto rounded-full mb-4"
      />
      <p className="text-gray-600 mb-2">
        Name: {user.displayName || "No name"}
      </p>
      <p className="text-gray-600 mb-4">Email: {user.email || "No email"}</p>

      <button
        onClick={() => navigate("/update-profile")}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mr-3"
      >
        Update Profile
      </button>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
