import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import learnImage from "../../image/learn-coding.jpg";
import practiceImage from "../../image/practice-languages.jpg";
import stayImage from "../../image/stay-fit.jpg";

const slides = [
  {
    id: 1,
    title: "Learn Coding & Teach Others",
    subtitle:
      "Join SkillSwap to exchange your coding knowledge with learners nearby and grow together.",
    image: learnImage,
    bgColor: "#f3f4f6",
  },
  {
    id: 2,
    title: "Practice Languages Together",
    subtitle:
      "Find people who want to learn your language and help you master theirs — all locally!",
    image: practiceImage,
    bgColor: "#e0f2fe",
  },
  {
    id: 3,
    title: "Stay Fit with Yoga & Dance",
    subtitle:
      "Swap your yoga or dance sessions with others and build a healthy, active community.",
    image: stayImage,
    bgColor: "#fef3c7",
  },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  // Auto slide change
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative w-full h-[520px] sm:h-[580px] md:h-[520px] rounded-3xl overflow-hidden shadow-xl transition-all"
      style={{ backgroundColor: slide.bgColor }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 py-8 sm:py-10"
        >
          {/* Left Text Section */}
          <motion.div
            className="w-full md:w-1/2 text-center md:text-left space-y-4 sm:space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-800 leading-tight">
              {slide.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              {slide.subtitle}
            </p>
            <motion.a
              href="/signup"
              whileHover={{ scale: 1.1 }}
              className="inline-block bg-indigo-600 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow hover:bg-indigo-700 transition"
            >
              Join Now
            </motion.a>
          </motion.div>

          {/* Right Image Section */}
          <motion.div
            className="w-full md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-[85%] sm:w-[70%] md:w-[480px] lg:w-[600px] object-contain drop-shadow-2xl rounded-2xl"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? "bg-indigo-600 w-6" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
