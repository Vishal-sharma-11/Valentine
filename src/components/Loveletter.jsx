import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { useState } from "react";

export default function LoveLetter() {
  const [startTyping, setStartTyping] = useState(false);

  return (
    <div
      id="love-letter"
      className="min-h-screen flex justify-center items-center bg-gradient-to-b from-pink-50 via-rose-50 to-pink-50 px-6 font-popins"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        onViewportEnter={() => setStartTyping(true)}
        className="max-w-2xl w-auto bg-white/85 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-pink-200/60 z-10"
      >
        {startTyping && (
          <div className="text-pink-700 text-xl sm:text-2xl leading-relaxed font-medium font-popins">
            <Typewriter
              options={{
                strings: [
                  "Dear Love ❤️",
                  "You make my world brighter every single day.",
                  "This little website is my way of saying...",
                  "I love you more than words can explain 💕",
                  "I am so grateful to have you in my life.",
                ],
                autoStart: true,
                loop: false,
                delay: 40,
              }}
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
