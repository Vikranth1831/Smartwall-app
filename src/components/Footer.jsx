import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-gray-700">
        {/* Logo & Tagline */}
        <div className="flex flex-col items-start">
          <img 
            src="/image.png" 
            alt="SmartWall Logo" 
            className="h-16 sm:h-20 mb-3"
          />
          <p className="text-sm font-medium max-w-xs">
            We make walls visually live ®
          </p>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/privacy-policy" className="hover:text-indigo-600 transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/t&c" className="hover:text-indigo-600 transition">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/shipping-policy" className="hover:text-indigo-600 transition">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="/refund-policy" className="hover:text-indigo-600 transition">
                Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Smart Wall Info */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Smart Wall</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-indigo-600 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-indigo-600 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Digital Wall Painting Arts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Magnetic Interactive Games
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Curriculum Mapping Games
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Logical Game on the Wall
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Jump-N-Joy Game on the Floor
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600 transition">
                Language Learning Games
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 py-4 text-center text-sm text-gray-600 border-t px-4 sm:px-6 lg:px-8">
        © All rights reserved to SmartWALL Education 2025
      </div>
    </footer>
  );
}

export default Footer;
