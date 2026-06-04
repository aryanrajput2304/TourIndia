import React, { useState } from "react";
import { FaBars, FaSearch, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-white">
          Tour<span className="text-cyan-400">India</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <Link
            to="/"
            className="hover:text-cyan-400 transition hover:border-b-2 border-cyan-400"
          >
            Home
          </Link>

          <Link
            to="/states"
            className="hover:text-cyan-400 transition hover:border-b-2 border-cyan-400"
          >
            States
          </Link>

          <Link
            to="/categories"
            className="hover:text-cyan-400 transition hover:border-b-2 border-cyan-400"
          >
            Categories
          </Link>

          <Link
            to="/about"
            className="hover:text-cyan-400 transition hover:border-b-2 border-cyan-400"
          >
            About
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/states")}
            className="hidden md:block bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-full transition"
          >
            Explore Now
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <div className="px-6 flex flex-col gap-5 bg-black/80 backdrop-blur-xl text-white">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Home
          </Link>

          <Link
            to="/states"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            States
          </Link>

          <Link
            to="/categories"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            Categories
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-cyan-400"
          >
            About
          </Link>

          <button
            onClick={() => navigate("/states")}
            className="bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl transition mb-3"
          >
            Explore Now
          </button>
        </div>
      </div>
    </nav>
  );
}
