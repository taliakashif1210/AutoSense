import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaMapMarkedAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + Intro */}
        <div>
          <h3 className="text-2xl font-bold mb-3">AutoSense</h3>
          <p className="text-sm text-gray-600">
            Smart car recommendations powered by AI.  
            Discover, compare, and explore vehicles tailored to your lifestyle.
          </p>

          {/* USA Tagline */}
          <div className="flex items-center gap-2 mt-4 text-gray-700 font-semibold">
            <FaMapMarkedAlt className="text-blue-600" size={20} />
            <span>Driven by AI. Built in the USA.</span>
          </div>
        </div>

        {/* Explore Section */}
        <div className="px-10">
          <h3 className="text-lg font-bold mb-4">EXPLORE</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Car Listings</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">AI Recommendations</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Popular Cars</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Luxury Fleet</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="px-10">
          <h3 className="text-lg font-bold mb-4">SERVICES</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Compare Cars</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Finance & Leasing</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">AI Search Guide</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-800">Dealership Partners</a></li>
          </ul>
        </div>

        {/* Social + Legal */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left mt-3">
          
          {/* Social Icons */}
          <div className="flex gap-4 mb-4">
            <a href="#" className="text-gray-600 hover:text-pink-500"><FaInstagram size={18} /></a>
            <a href="#" className="text-gray-600 hover:text-blue-600"><FaFacebookF size={18} /></a>
            <a href="#" className="text-gray-600 hover:text-sky-500"><FaTwitter size={18} /></a>
            <a href="#" className="text-gray-600 hover:text-blue-700"><FaLinkedinIn size={18} /></a>
          </div>

          {/* Bottom Links */}
          <div className="space-y-2 text-sm mb-4">
            <a href="#" className="block text-gray-600 hover:text-gray-800">About</a>
            <a href="#" className="block text-gray-600 hover:text-gray-800">Contact</a>
            <a href="#" className="block text-gray-600 hover:text-gray-800">Privacy Policy</a>
          </div>

          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} AutoAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
