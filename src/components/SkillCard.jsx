import React from "react";
import { useNavigate } from "react-router-dom";

const SkillCard = ({ skill }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-5">
      <img
        src={skill.image}
        alt={skill.skillName}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{skill.skillName}</h3>
      <p className="text-gray-600 mb-3">{skill.description}</p>
      <div className="flex justify-between items-center text-sm text-gray-700 mb-4">
        <span>💰 ${skill.price}</span>
        <span>⭐ {skill.rating}</span>
      </div>
      <button
        onClick={() => navigate(`/skill/${skill.skillId}`)}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        View Details
      </button>
    </div>
  );
};

export default SkillCard;
