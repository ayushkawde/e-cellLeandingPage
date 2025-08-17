import React, { useState } from "react";
import logo from "../Assets/e-cell logo.png"; // Import the logo

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-blue-500 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="E-Cell Logo" className="h-10 w-auto" />
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#hero" className="hover:text-black text-white">Home</a>
          <a href="#about" className="hover:text-black text-white">About</a>
          <a href="#upcoming" className="hover:text-black text-white">Event</a>
          <a href="#register" className="hover:text-black text-white" >Register</a>
          <a href="#contact" className="hover:text-black text-white">Contact</a>
        </nav>
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-1 w-6 bg-white mb-1 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block h-1 w-6 bg-white mb-1 transition-all ${menuOpen ? "opacity-0" : ""}`}></span>
          <span className={`block h-1 w-6 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-black px-4 pt-2 pb-4 shadow">
          <a href="#hero" className="block py-2 hover:text-black text-white">Home</a>
          <a href="#about" className="block py-2 hover:text-black text-white">About</a>
          <a href="#upcoming" className="block py-2 hover:text-black text-white">Event</a>
          <a href="#register" className="block py-2 hover:text-black text-white">Register</a>
          <a href="#contact" className="block py-2 hover:text-black text-white">Contact</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
