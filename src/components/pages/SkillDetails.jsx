import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        const foundSkill = data.find((s) => s.skillId === parseInt(id));
        if (!foundSkill) {
          toast.error("Skill not found!");
          navigate("/");
        } else {
          setSkill(foundSkill);
        }
      })
      .catch(() => toast.error("Failed to load skill data"));
  }, [id, navigate]);

  if (!skill) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Loading skill details...
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-xl shadow-md">
      <button
        onClick={() => navigate("/")}
        className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition mb-6"
      >
        ← Back to Home
      </button>

      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={skill.image}
          alt={skill.skillName}
          className="w-full md:w-1/2 h-64 object-cover rounded-lg"
        />
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-2">{skill.skillName}</h2>
          <p className="text-gray-600 mb-2">
            <strong>Category:</strong> {skill.category}
          </p>
          <p className="text-gray-600 mb-2">
            <strong>Instructor:</strong> {skill.providerName}
          </p>
          <p className="text-gray-600 mb-2">
            <strong>Email:</strong> {skill.providerEmail}
          </p>
          <p className="text-gray-600 mb-2">
            <strong>Price:</strong> ${skill.price}
          </p>
          <p className="text-gray-600 mb-2">
            <strong>Rating:</strong> ⭐ {skill.rating}
          </p>
          <p className="text-gray-600 mt-4">{skill.description}</p>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
