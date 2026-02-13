import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FloatingHearts from "./FloatingHearts";

const photos = [
  {
    label: "Where we met",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.27.25%20AM.jpeg",
    color: "linear-gradient(135deg, #bde0fe 0%, #a2d2ff 100%)",
  },
  {
    label: "Our First date",
    src: "/photos/first-date.jpeg",
    color: "linear-gradient(135deg, #ffd1dc 0%, #ff9fb3 100%)",
  },
  {
    label: "Our cutest photo",
    src: "/photos/IMG_20251005_125907954_HDR.jpg",
    color: "linear-gradient(135deg, #ffe7a3 0%, #ffc37a 100%)",
  },
  {
    label: "Thumbs Up",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.22.55%20AM.jpeg",
    color: "linear-gradient(135deg, #d0f7e6 0%, #9fe6c6 100%)",
  },
  {
    label: "That eye contact",
    src: "/photos/IMG_20251005_125618036_HDR.jpg",
    color: "linear-gradient(135deg, #ffd1dc 0%, #ff9fb3 100%)",
  },

  {
    label: "This is also cute tho",
    src: "/photos/cute.jpeg",
    color: "linear-gradient(135deg, #ffe7a3 0%, #ffc37a 100%)",
  },
  {
    label: "Hmmmmm, Hauz khas",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.26.55%20AM.jpeg",
    color: "linear-gradient(135deg, #ffd6a5 0%, #fdffb6 100%)",
  },
  {
    label: "Thankyou for making my birthday special",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.26.12%20AM.jpeg",
    color: "linear-gradient(135deg, #caf0f8 0%, #90e0ef 100%)",
  },
  {
    label: "Khana ni khaya jaaara to ye sab kar rhe the",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.26.13%20AM.jpeg",
    color: "linear-gradient(135deg, #f1c0e8 0%, #cfbaf0 100%)",
  },

  {
    label: "Sribash being angry",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.22.06%20AM.jpeg",
    color: "linear-gradient(135deg, #e4d7ff 0%, #cbb7ff 100%)",
  },
  {
    label: "I wish i could go back to this drive with you again",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.22.24%20AM.jpeg",
    color: "linear-gradient(135deg, #ffd6f5 0%, #ffb6e6 100%)",
  },
  {
    label: "You being cute",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.26.11%20AM.jpeg",
    color: "linear-gradient(135deg, #e2f0cb 0%, #b5e48c 100%)",
  },
  {
    label: "Eye contact part 2",
    src: "/photos/amazing.jpeg",
    color: "linear-gradient(135deg, #c7f0ff 0%, #9bc9ff 100%)",
  },

  {
    label: "Jawline check",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.26.10%20AM.jpeg",
    color: "linear-gradient(135deg, #ffe5d9 0%, #ffcdb2 100%)",
  },
  {
    label: "I wish i could go back to this moment with you again",
    src: "/photos/WhatsApp%20Image%202026-02-14%20at%2012.23.44%20AM.jpeg",
    color: "linear-gradient(135deg, #fde2ff 0%, #f7b7ff 100%)",
  },
];

export default function PhotoGallery() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <section
      id="gallery"
      className="relative z-10 px-5 pt-18 pb-24 font-popins bg-[radial-gradient(circle_at_top,_#fff8fb_0%,_#ffeef6_45%,_#fbe1ee_100%)]"
    >
      <FloatingHearts />
      <div className="relative z-10">
        <div className="max-w-[720px] mx-auto mb-9 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted-foreground)] mb-2">
            Photo Gallery
          </p>
          <h2 className="text-[clamp(30px,4vw,46px)] text-[color:var(--foreground)] font-romantic m-0">
            Our little memories
          </h2>
          <p className="mt-2 text-base text-[color:var(--muted-foreground)]">
            Swap these with your favorite photos.
          </p>
        </div>

        <div className="grid gap-4 max-w-[980px] mx-auto [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
          {photos.map((photo) => (
            <div
              key={photo.label}
              className="bg-white rounded-[18px] p-3 shadow-[0_18px_32px_-26px_rgba(0,0,0,0.35)] border border-pink-300/20"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(photo)}
                className="w-full text-left"
                aria-label={`Open ${photo.label}`}
              >
                <div
                  className="w-full aspect-[4/5] rounded-[14px] border border-pink-200/40 overflow-hidden"
                  style={{ background: photo.color }}
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </button>
              <p className="mt-2.5 mx-1 mb-0.5 text-sm font-semibold text-[color:var(--foreground)]">
                {photo.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 bg-pink-500 text-whFite no-underline shadow-[0_14px_30px_-20px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-22px_rgba(0,0,0,0.45)]"
            to="/home#something-for-you"
          >
            Back to the surprise
          </Link>
        </div>
      </div>
      {activePhoto ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-10"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute -top-12 right-0 rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-pink-700 shadow-md transition hover:bg-white"
            >
              Close
            </button>
            <div className="rounded-3xl bg-white/90 p-3 shadow-2xl">
              <div className="overflow-hidden rounded-2xl bg-black/5">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <p className="mt-3 text-center text-base font-semibold text-[color:var(--foreground)]">
                {activePhoto.label}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
