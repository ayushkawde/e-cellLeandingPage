import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhoneAlt, FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-indigo-600 text-white px-3 py-2 rounded-lg font-bold">E</div>
            <h2 className="text-xl font-bold text-white">E-Cell RGPV</h2>
          </div>
          <p className="text-sm mb-4">
            Empowering the next generation of entrepreneurs at RGPV.
            Join us in building innovative solutions for tomorrow&apos;s challenges.
          </p>
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-700 p-2 rounded-full hover:bg-indigo-500">
              <FaFacebookF className="text-white" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-700 p-2 rounded-full hover:bg-indigo-500">
              <FaTwitter className="text-white" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-700 p-2 rounded-full hover:bg-indigo-500">
              <FaLinkedinIn className="text-white" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-700 p-2 rounded-full hover:bg-indigo-500">
              <FaInstagram className="text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/events" className="hover:text-white">Events</a></li>
            <li><a href="/achievements" className="hover:text-white">Achievements</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><MdEmail /> ecell@rgpv.ac.in</li>
            <li className="flex items-center gap-2"><FaPhoneAlt /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><MdLocationOn /> RGPV Campus, Bhopal</li>
            <li className="flex items-center gap-2"><FaGlobe /> www.ecellrgpv.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} E-Cell RGPV. All rights reserved. Built with ❤️ for entrepreneurs.
      </div>
    </footer>
  );
};

export default Footer;
