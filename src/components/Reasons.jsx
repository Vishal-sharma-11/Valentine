import { motion } from "framer-motion";
import { FaSmile, FaHeart, FaLaugh, FaStar, FaHandsHelping, FaMoon } from "react-icons/fa";

const reasons = [
  { icon: <FaSmile />, text: "Your smile makes my day brighter" },
  { icon: <FaHeart />, text: "You have the kindest heart" },
  { icon: <FaLaugh />, text: "Your laugh is my favorite sound" },
  { icon: <FaStar />, text: "You make everything feel special" },
  { icon: <FaHandsHelping />, text: "You always care so deeply" },
  { icon: <FaMoon />, text: "You are my calm in chaos" },
];

export default function Reasons() {
  return (
    <section className="min-h-screen bg-white py-16 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-pink-600 mb-12">
        Reasons Why I Love You 💕
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            className="bg-pink-50 p-6 rounded-2xl shadow-lg text-center cursor-pointer"
          >
            <div className="text-4xl text-pink-500 mb-4">
              {reason.icon}
            </div>
            <p className="text-lg text-gray-700">
              {reason.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
