import React from "react";

const HappyValentine = () => {
  return (
    <>
      <div className="bg-pink-50 flex min-h-screen flex-col items-center">
        <div className="mb-6 animate-bounce bg-pink-50 mt-40">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-16 h-16 mx-auto color drop-shadow-lg"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <h1 className="text-9xl font-romantic font-medium valentine-color">
          Happy Valentine's Day
        </h1>
        <p className="text-2xl mt-4 muted font-popins font-light leading-relaxed max-w-2xl text-center">
          To the most amazing person in my life. You make every day feel like Valentine&apos;s Day.
        </p>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

    </>
  );
};

export default HappyValentine;
