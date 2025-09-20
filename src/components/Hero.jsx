import React from "react";

const images = [
  "/slide-1.jpeg",
  "/slide-2.jpg",
  "/slide-3.png",
  "/seaanimals.jpg",
  "/animalhero.jpg",
  "/seaanimals.jpg",
  "/train.jpg",
  "/wildanimals.jpg",
  // add more images here if needed
];

export default function Hero() {
  return (
    <div
      className="overflow-hidden w-full mt-2 relative"
      style={{ height: "46vh", maxHeight: "46vh", minHeight: "230px" }}
    >
      <div
        className="inline-block animate-scroll h-full"
        style={{ whiteSpace: "nowrap" }}
      >
        {[...images, ...images].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`slide-${i}`}
            className="inline-block object-cover h-full w-full max-w-none"
            style={{
              verticalAlign: "top",
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: inline-flex;
          animation: scroll 30s linear infinite;
          will-change: transform;
        }
        /* Remove fixed widths so images take full container width */
        .animate-scroll img {
          width: 100% !important;
          min-width: auto !important;
        }
      `}</style>
    </div>
  );
}
