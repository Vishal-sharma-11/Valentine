import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ValentinePage() {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yes, setYes] = useState(false);
  const navigate = useNavigate();

  const moveNo = () => {
    setNoPos({
      x: Math.random() * 200 - 100,
      y: Math.random() * 120 - 60,
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#fff5f7] overflow-hidden text-center px-6">
      {/* Gift heart emoji */}
      <div className="text-5xl mb-6">💝</div>

      {!yes ? (
        <>
          {/* Title */}
          <h1 className=" text-9xl font-romantic text-pink-600 mb-4">
            Will you be my Valentine?
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 mb-12 max-w-md">
            I promise to be your favorite person to annoy 💕
          </p>

          {/* Buttons */}
          <div className="relative flex gap-6 items-center justify-center">
            {/* YES */}
            <button
              onClick={() => setYes(true)}
              className="px-10 py-3 rounded-full bg-pink-500 text-white text-lg shadow-lg hover:scale-110 transition"
            >
              Yes! 💗
            </button>

            {/* NO */}
            <motion.button
              onMouseEnter={moveNo}
              animate={noPos}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="px-8 py-3 rounded-full bg-red-400 text-white text-lg shadow-md"
            >
              No
            </motion.button>
          </div>

          {/* Footer hint */}
          <p className="mt-16 text-sm text-gray-500">
            (Don’t worry, I know you want to click "Yes")
          </p>
        </>
      ) : (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <h2 className="text-4xl text-pink-600 font-bold mb-4">YAY 💖</h2>
          <p className="text-lg text-gray-700">
            I know you couldn’t resist my charm 😘
          </p>
          <p className="text-lg text-gray-700">
            You just made me the happiest person alive 🥰
          </p>
          <button
            onClick={() => navigate("/home")}
            className="mt-6 px-8 py-3 rounded-full bg-pink-500 text-white text-lg shadow-lg hover:scale-105 transition"
          >
            Click here
          </button>
        </motion.div>
      )}
    </section>
  );
}
