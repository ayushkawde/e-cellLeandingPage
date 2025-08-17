import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaGlobe } from "react-icons/fa";

const words = ["Innovate", "Inspire", "Create", "Lead"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000); // changes word every 2 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-white text-black h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Rotating Globe */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute top-1/4 right-1/2.2 text-9xl opacity-30"
      >
        <FaGlobe />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl pt-9 text-black font-bold text-center"
      >
        Welcome to <span className="text-blue-500 pt-9">E-Cell RGPV</span>
      </motion.h1>

      {/* Animated Words */}
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
        className="text-3xl text-black font-semibold mt-4 h-10"
      >
        {words[index]}
      </motion.div>

      {/* Subtitle */}
      <p className="mt-6 text-black max-w-2xl text-center">
        E-Cell RGPV is the official Entrepreneurship Cell of RGPV, dedicated to igniting innovation, nurturing startups, and building leaders of tomorrow. We bring together students, mentors, and industry leaders to create a thriving entrepreneurial ecosystem on campus.
      </p>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="mt-8 px-6 py-3 bg-blue-500 text-black rounded-xl shadow-lg font-semibold hover:bg-blue-400"
        onClick={() => {
    document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  }}
      >
        Register Now
      </motion.button>
    </section>
  );
}
