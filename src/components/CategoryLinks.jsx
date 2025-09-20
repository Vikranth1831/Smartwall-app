import React from "react";
import {
  FaPaintBrush,
  FaMagnet,
  FaTrophy,
  FaPuzzlePiece,
  FaRunning,
  FaLanguage,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function CategoryLinks({ selected, onSelect }) {
  const cats = [
    {
      id: "DIGITAL",
      title: "DIGITAL",
      subtitle: "Wall Painting Arts",
      Icon: FaPaintBrush,
      gradient: "from-yellow-400 to-orange-500",
      underline: "bg-yellow-400",
    },
    {
      id: "MAGNETIC",
      title: "MAGNETIC",
      subtitle: "Interactive Games",
      Icon: FaMagnet,
      gradient: "from-pink-400 to-violet-500",
      underline: "bg-pink-400",
    },
    {
      id: "CURRICULUM",
      title: "CURRICULUM",
      subtitle: "Mapping Games",
      Icon: FaTrophy,
      gradient: "from-blue-400 to-cyan-500",
      underline: "bg-cyan-500",
    },
    {
      id: "LOGICAL",
      title: "LOGICAL",
      subtitle: "Game on the Wall",
      Icon: FaPuzzlePiece,
      gradient: "from-indigo-400 to-indigo-600",
      underline: "bg-indigo-500",
    },
    {
      id: "JUMP",
      title: "JUMP-N-JOY",
      subtitle: "Game on the Floor",
      Icon: FaRunning,
      gradient: "from-emerald-400 to-emerald-600",
      underline: "bg-emerald-500",
    },
    {
      id: "LANGUAGE",
      title: "LANGUAGE",
      subtitle: "Learning Games",
      Icon: FaLanguage,
      gradient: "from-rose-400 to-rose-600",
      underline: "bg-rose-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
      <div className="flex gap-8 items-center justify-center flex-wrap">
        {cats.map((c) => {
          const active = selected === c.id;
          const Icon = c.Icon;

          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className="group flex flex-col items-center gap-5 transition-all w-22 sm:w-28 md:w-32"
              aria-pressed={active}
            >
              {/* circle wrapper */}
              <div
                className={`relative w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-all duration-500
                  ${active ? "scale-110 shadow-2xl" : "hover:scale-110 hover:shadow-lg"}`}
              >
                <div
                  className={`absolute inset-0 rounded-full p-[3px] transition-all duration-500 
                    ${
                      active
                        ? `bg-gradient-to-r ${c.gradient} animate-pulse`
                        : "bg-gradient-to-r from-gray-200 to-gray-300 group-hover:from-indigo-200 group-hover:to-indigo-400"
                    }
                    `}
                >
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center" />
                </div>

                {/* Animate icon with framer-motion */}
                <motion.div
                  initial={{ scale: 1, rotate: 0 }}
                  whileHover={{ scale: 1.5, rotate: 10, transition: { duration: 0.3 } }}
                  animate={{ rotate: active ? 5 : 0, scale: active ? 1.3 : 1.6 }}
                  className={`relative w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-colors duration-500
                    ${
                      active
                        ? `bg-gradient-to-br ${c.gradient} text-white shadow-lg`
                        : "bg-white text-gray-700 group-hover:bg-indigo-50"
                    }
                    `}
                >
                  <Icon
                    className={`text-3xl sm:text-4xl transition-colors duration-500 ${
                      active ? "text-white" : "text-indigo-600 group-hover:text-indigo-700"
                    }`}
                  />
                </motion.div>
              </div>

              {/* title + subtitle */}
              <div className="text-center select-none">
                <div className="uppercase text-xs sm:text-sm font-bold text-gray-800">
                  {c.title}
                </div>
                <div className="text-gray-500 text-[9px] sm:text-xs">{c.subtitle}</div>
              </div>

              {/* underline indicator */}
              <div
                className={`mt-1 h-1 rounded-full w-14 transition-all duration-500 ${
                  active
                    ? `${c.underline} opacity-100 scale-x-100`
                    : "bg-transparent opacity-0 scale-x-0 group-hover:opacity-40 group-hover:scale-x-100"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
