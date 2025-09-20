import React, { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 rounded-full p-3 shadow-lg
                 bg-indigo-600 text-white hover:bg-indigo-700 transition
                 animate-bounce focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50"
      title="Back to top"
      aria-label="Back to top"
    >
      <FiArrowUp className="text-xl" />
    </button>
  );
}
