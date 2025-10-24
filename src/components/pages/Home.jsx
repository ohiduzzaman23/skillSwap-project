import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Slider from "./Slider";
import SkillCard from "../SkillCard";

const Home = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true); // 🔹 Loading state

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        setSkills(data);
        setLoading(false); // 🔹 Stop loading after data loaded
      })
      .catch((error) => {
        console.error("Error loading skills:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <section className="w-11/12 mx-auto my-10 text-center">
        <motion.h1
          className="text-4xl font-extrabold text-indigo-600 mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to SkillSwap
        </motion.h1>

        <motion.p
          className="text-gray-600 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Learn, teach, and grow by sharing your skills with others!
        </motion.p>

        {/* Hero Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <Slider />
        </motion.div>
      </section>

      <section className="bg-gradient-to-r from-blue-200 via-purple-300 to-pink-200 py-5">
        <div className="w-11/12 mx-auto my-10">
          <motion.h2
            className="text-center text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Popular Skills
          </motion.h2>

          {loading ? (
            <div className="flex justify-center items-center py-10">
              <motion.div
                className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 1,
                }}
              ></motion.div>
              <p className="ml-3 text-indigo-600 font-semibold">Loading...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.slice(0, 6).map((skill, index) => (
                <motion.div
                  key={skill.skillId}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SkillCard skill={skill} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="w-11/12 mx-auto my-10">
        <motion.h2
          className="text-center text-3xl font-bold mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          How It Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: "🧠",
              title: "1. Learn a Skill",
              text: "Choose a skill that interests you from our wide range of categories.",
            },
            {
              icon: "🤝",
              title: "2. Connect & Practice",
              text: "Connect with skilled providers and start learning together.",
            },
            {
              icon: "🚀",
              title: "3. Share & Grow",
              text: "Exchange your own skills and help others grow while improving yourself.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="text-4xl mb-3">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
