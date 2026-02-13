import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FloatingHearts from "./FloatingHearts";

const questions = [
  {
    question: "Who picks the silliest fights in this relationship? 🤭",
    options: ["Always You", "No One", "Me"],
    correct: "Me",
  },
  {
    question: "Who loves more? 😌",
    options: ["You", "Me", "Both"],
    correct: "You",
  },
  {
    question: "Who gets jealous faster? 👀",
    options: ["You", "Me", "No One"],
    correct: "Me",
  },
  {
    question: "Who thinks about the other all the time? 💭",
    options: ["You", "Me", "Both"],
    correct: "You",
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const currentQuestion = questions[current];
  const isCorrect = selected && selected === currentQuestion.correct;

  const handleNext = () => {
    if (!selected) return;

    if (selected === currentQuestion.correct) {
      setScore(score + 1);
    }

    if (current + 1 < total) {
      setCurrent(current + 1);
      setSelected("");
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected("");
    setScore(0);
    setFinished(false);
  };

  return (
    <section
      id="quiz"
      className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-amber-50 px-4 py-16 font-popins"
    >
      <FloatingHearts />
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-2xl rounded-3xl bg-white/80 backdrop-blur-lg border border-pink-200/60 shadow-2xl px-6 sm:px-10 py-10 text-center"
      >
        <h1 className="text-6xl font-romantic font-bold text-pink-700 mb-10">
          Quiz for you 😘
        </h1>

        {finished ? (
          <div className="rounded-3xl bg-pink-50/80 border border-pink-200/70 px-6 py-8">
            <p className="text-lg text-pink-700 mb-2">
              You got {score} out of {total} right.
            </p>
            <p className="text-pink-600 mb-6">
              {score === total
                ? "Perfect score! You know us so well 💖"
                : "Still adorable. Want to try again? 💗"}
            </p>
            <button
              onClick={handleRestart}
              className="inline-flex items-center justify-center rounded-full bg-pink-500 px-6 py-2 text-white shadow-lg transition hover:bg-pink-600"
            >
              Play again 💞
            </button>
          </div>
        ) : (
          <div className="rounded-3xl bg-pink-50/80 border border-pink-200/70 px-6 sm:px-10 py-8">
            <div className="flex items-center justify-between text-sm text-pink-500 mb-3">
              <span>
                Question {current + 1} of {total}
              </span>
              <span>{Math.round(((current + 1) / total) * 100)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-pink-100 overflow-hidden mb-6">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 transition-all"
                style={{ width: `${((current + 1) / total) * 100}%` }}
              />
            </div>

            <p className="text-[color:var(--muted-foreground)] mb-6 text-2xl font-semibold font-romantic">
              {currentQuestion.question}
            </p>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selected === option;
                return (
                  <button
                    key={option}
                    onClick={() => setSelected(option)}
                    className={`w-full rounded-2xl border px-4 py-3 text-left transition font-popins ${
                      isSelected
                        ? "border-pink-400 bg-pink-500 text-white shadow-md"
                        : "border-pink-200 bg-white text-[color:var(--muted-foreground)] hover:border-pink-400 hover:text-pink-700"
                    }`}
                    aria-pressed={isSelected}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <p className="text-pink-600 mt-5 min-h-[24px]">
              {isCorrect
                ? "Correct! You're so smart 😍"
                : selected
                  ? "Ohoo! Please think again 😅"
                  : ""}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              {!isCorrect && selected ? (
                <button
                  onClick={() => setSelected("")}
                  className="rounded-full border border-pink-300 px-5 py-2 text-pink-600 transition hover:border-pink-400 hover:text-pink-700"
                >
                  Try again 💫
                </button>
              ) : null}
              <button
                onClick={handleNext}
                disabled={!isCorrect}
                className={`rounded-full px-6 py-2 text-white shadow-lg transition ${
                  isCorrect
                    ? "bg-rose-500 hover:bg-rose-600"
                    : "bg-rose-200 cursor-not-allowed"
                }`}
              >
                {current + 1 === total ? "Finish ❤️" : "Next 💖"}
              </button>
            </div>
          </div>
        )}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 bg-pink-500 text-white no-underline shadow-[0_14px_30px_-20px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-22px_rgba(0,0,0,0.45)]"
            to="/home#something-for-you"
          >
            Back to the surprise
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
