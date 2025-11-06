import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0f172a] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-lg font-poppins">

      {/* Brand Logo */}
      <div className="flex items-center space-x-2 text-2xl font-bold tracking-wide">
  <img 
    src={logo} 
    alt="AutoSense Logo" 
    className="w-10 h-10 object-contain"
  />
  <span>
    <span className="text-[#38bdf8]">Auto</span>Sense
  </span>
</div>


      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-10 text-lg">
        <li><Link to="/" className="hover:text-[#38bdf8] transition">Home</Link></li>
        <li><Link to="/cars" className="hover:text-[#38bdf8] transition">Cars</Link></li>
        <li><Link className="hover:text-[#38bdf8] transition">Contact</Link></li>
      </ul>

      {/* Desktop CTA */}
      <div className="hidden md:block">
        <Link
          className="px-5 py-2 rounded-md border border-[#38bdf8] text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#0f172a] transition font-medium"
        >
          Login
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#0f172a] text-white flex flex-col items-center space-y-6 py-6 md:hidden shadow-xl transition">
          <Link to="/" className="hover:text-[#38bdf8]" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/cars" className="hover:text-[#38bdf8]" onClick={() => setIsOpen(false)}>Cars</Link>
          <Link to="/recommend" className="hover:text-[#38bdf8]" onClick={() => setIsOpen(false)}>AI Recommendation</Link>
          <Link to="/about" className="hover:text-[#38bdf8]" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" className="hover:text-[#38bdf8]" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link
            to="/login"
            className="px-5 py-2 border border-[#38bdf8] rounded-md hover:bg-[#38bdf8] hover:text-[#0f172a] transition"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
