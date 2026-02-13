import React from "react";

const SomethingForYou = () => {
  const gifts = [
    {
      title: "Surprise 1",

      link: "/quiz",
      src: "/love-letter.gif",
    },
    {
      title: "Surprise 2",

      link: "/love-letter",
      src: "/milk-and-mocha.gif",
    },
    {
      title: "Surprise 3",

      link: "/photo-gallery",
      src: "/photo-gallery.gif",
    },
  ];

  return (
    <section
      id="something-for-you"
      className="relative z-10 px-5 pt-18 pb-24 font-popins bg-[radial-gradient(circle_at_top,_#fff1f4_0%,_#ffe6ee_45%,_#f9dbe6_100%)]"
    >
      <div className="max-w-[720px] mx-auto mb-9 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted-foreground)] mb-2">
          Something for you
        </p>
        <h2 className="text-[clamp(32px,4vw,48px)] text-[color:var(--foreground)] font-romantic m-0">
          Three little surprises
        </h2>
        <p className="mt-2 text-base text-[color:var(--muted-foreground)]">
          Tap a card to open your gift.
        </p>
      </div>

      <div className="grid gap-4 max-w-[980px] mx-auto [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
        {gifts.map((gift) => {
          return (
            <a
              key={gift.title}
              className="h-64 group relative block overflow-hidden rounded-[26px] border-2 border-pink-300 bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50 px-5 pb-7 pt-32 text-left shadow-[0_22px_44px_-30px_rgba(0,0,0,0.35)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_rgba(0,0,0,0.45)]"
              href={gift.link}
            >
              <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2">
                <img
                  className="h-30 w-30 rounded-full border-2 border-white shadow-md"
                  src={gift.src || "/milk-and-mocha.gif"}
                  alt="Milk and Mocha hug gif"
                  loading="lazy"
                />
              </div>
              <span className="pointer-events-none absolute inset-0">
                <span className="absolute left-1/2 top-0 h-full w-7 -translate-x-1/2 bg-[linear-gradient(180deg,#fb7185_0%,#f472b6_50%,#fb7185_100%)] opacity-80" />
                <span className="absolute left-0 top-1/2 h-7 w-full -translate-y-1/2 bg-[linear-gradient(90deg,#fb7185_0%,#f472b6_50%,#fb7185_100%)] opacity-80" />
              </span>

              <span className="relative block mb-5 pt-6 text-center"></span>
              <span className="relative block rounded-[16px] border-2 border-white/80 bg-white/90 px-4 py-3 text-[15px] font-bold text-rose-500 transition duration-200 group-hover:scale-[1.02] text-center">
                {gift.title}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default SomethingForYou;
