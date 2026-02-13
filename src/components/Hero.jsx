import { motion } from "framer-motion";
import { path } from "framer-motion/client";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
function handleClick() {
  window.location.href = "/valentine-question";
}


export default function Hero() {
  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center 
      bg-gradient-to-br from-pink-200 to-purple-200 text-center px-4"
    >
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-bold text-pink-700 "
      >
        Hey Surbhi!! <FaHeart className="inline text-red-500" />
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 text-lg text-purple-700"
      >
        I made something special just for you 💖
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full shadow-lg"
        onClick={() => {
          handleClick();
        }}
      >
        Click here, my love 💌
      </motion.button>
    </div>
  );
}
