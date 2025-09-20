import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaChevronDown, FaShoppingCart, FaUserCircle, FaSearch } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar({ selectedCategory, setSelectedCategory }) {
  const [openLang, setOpenLang] = useState(false);
  const [lang, setLang] = useState("Select Language...");
  const { user } = useAuth();
  const { totalQty } = useCart();
  const navigate = useNavigate();

  const languages = [
    "English","Hindi","Telugu","Tamil","Bengali","Gujarati","Malayalam",
    "Kannada","Urdu","Punjabi","Marathi","Odia","Assamese"
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white bg-opacity-80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Left: logo + language */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <Link to="/">
            <img src="/image.png" alt="SmartWall Logo" className="h-10 sm:h-14" />
          </Link>

          <div className="relative" onClick={() => setOpenLang(!openLang)}>
            <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white shadow-sm w-40 sm:w-52 cursor-pointer select-none">
              <span className={lang === "Select Language..." ? "text-gray-400" : "text-gray-700 truncate"}>
                {lang}
              </span>
              <FaChevronDown className={`ml-auto transition-transform duration-300 ${openLang ? "rotate-180" : ""}`} />
            </div>

            {openLang && (
              <ul className="absolute z-20 mt-2 w-40 sm:w-52 bg-white border rounded-md shadow-lg max-h-56 overflow-y-auto animate-slide-in-right">
                {languages.map((l) => (
                  <li
                    key={l}
                    onClick={() => { setLang(l); setOpenLang(false); }}
                    className="px-3 py-2 hover:bg-indigo-50 cursor-pointer truncate"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Center: category links */}
        <div className="flex-1 flex justify-center overflow-x-auto">
          <ul className="flex gap-6 text-sm text-gray-700 whitespace-nowrap">
            {[
              { id: "DIGITAL", title: "DIGITAL", subtitle: "Wall Painting Arts" },
              { id: "MAGNETIC", title: "MAGNETIC", subtitle: "Interactive Games" },
              { id: "CURRICULUM", title: "CURRICULUM", subtitle: "Mapping Games" },
              { id: "LOGICAL", title: "LOGICAL", subtitle: "Game on the Wall" },
              { id: "JUMP", title: "JUMP-N-JOY", subtitle: "Game on the Floor" },
              { id: "LANGUAGE", title: "LANGUAGE", subtitle: "Learning Games" },
            ].map((cat) => (
              <li
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer text-center flex-shrink-0 hover:text-blue-600 transition ${
                  selectedCategory === cat.id ? "text-blue-600 font-semibold" : ""
                }`}
              >
                <div className="uppercase text-xs font-semibold">{cat.title}</div>
                <div className="text-gray-500 text-xs">{cat.subtitle}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: auth & cart */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {!user ? (
            <button
              onClick={() => navigate("/login")}
              className="px-3 sm:px-4 py-2 rounded-md bg-indigo-600 text-white shadow hover:bg-indigo-700 transition"
            >
              Login
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate("/search")}
                className="p-2 rounded-full hover:bg-indigo-50 transition"
                aria-label="Search"
              >
                <FaSearch className="text-lg" />
              </button>
              <div
                onClick={() => navigate("/profile")}
                className="flex flex-col items-center cursor-pointer select-none"
                aria-label="User Profile"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') navigate("/profile"); }}
              >
                <FaUserCircle className="text-2xl text-indigo-600" />
                <span className="text-xs text-gray-700 mt-0.5 truncate max-w-[80px]">
                 {user?.name ? user.name.split(" ")[0] : "User"}</span>
              </div>
            </>
          )}

          <div
            className="relative cursor-pointer"
            onClick={() => navigate("/cart")}
            aria-label="Shopping Cart"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate("/cart"); }}
          >
            <FaShoppingCart className="text-xl text-gray-700" />
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {totalQty}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="border-t" />
    </nav>
  );
}
