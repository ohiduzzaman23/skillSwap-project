import React, { useContext, useState } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const UpdateProfile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile(name, photo);
      toast.success("Profile updated successfully!");
      navigate("/my-profile");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile!");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-8 bg-white shadow mt-10 rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Update Profile</h2>

      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
        </div>

        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Photo URL:</label>
          <input
            type="text"
            placeholder="Enter photo URL"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;
