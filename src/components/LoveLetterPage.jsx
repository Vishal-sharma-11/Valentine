import React from "react";
import FloatingHearts from "./FloatingHearts";
import { Link } from "react-router-dom";
const letterLines = [
  "My love,",
  "I wanted a whole page just for you, a quiet space where I can say the things my heart keeps repeating.",
  "I care for you more than I ever planned to, You stay in my mind like a favorite song, one I want to play on repeat.",
  "You are my favorite feeling and my safest place. You bring me calm when the world is loud and light when days feel heavy.",
  "I choose you in the small moments and the big ones. I choose you today, and I will keep choosing you.",
  "I don't have the perfect words for how you make me feel, you're my first thought when i wake up and my last thought before i sleep. I just love you soooooooo muchhhhhhhhh ❤️",
  "Thank you for your patience, your kindness, and the way you make love feel like home., Thanyouuuu soo muchh for everything Surbhii",
  "Always yours,",
];

export default function LoveLetterPage() {
  return (
    <main className="relative z-10 min-h-screen px-5 pt-18 pb-24 font-popins bg-[radial-gradient(circle_at_top,_#fff0f6_0%,_#ffe0ed_45%,_#f7d2e4_100%)]">
      <FloatingHearts />
      <div className="text-center max-w-[760px] mx-auto mb-9">
        <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted-foreground)] mb-2">
          A Letter For You
        </p>
        <h1 className="text-[clamp(32px,4vw,52px)] text-[color:var(--foreground)] m-0 font-romantic">
          All my love, in one place
        </h1>
      </div>

      <div className="max-w-[820px] mx-auto bg-white rounded-[24px] pZ-7 sm:p-8 shadow-[0_24px_48px_-30px_rgba(0,0,0,0.35)] border border-pink-300/20">
        {letterLines.map((line) => (
          <p key={line} className="mb-4 text-base leading-[1.7] text-[color:var(--foreground)]">
            {line}
          </p>
        ))}
        <p className="mt-4 text-2xl text-[#b42366] font-romantic">
          Forever and always
        </p>
      </div>

      <div className="text-center mt-7">
        
        <Link
          className="inline-flex items-center justify-center rounded-full px-6 py-2.5 bg-pink-500 text-white no-underline shadow-[0_14px_30px_-20px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-22px_rgba(0,0,0,0.45)]"
          to="/home#something-for-you"
        >
          Back to the surprise
        </Link>
      </div>
    </main>
  );
}
