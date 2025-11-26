import React from "react";
import { Link } from "react-router-dom";
import Dropdown from "./Dropdown";
import "../styles/Navbar.css"; // Import custom CSS if needed.
import logo from '../logo.jpg'
const Navbar = () => {
  return (
    <nav className="navbar bg-blue-600 text-white shadow-md w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        {/* Left Section (Logo) */}
        <div className="flex items-center">
          <Link
            to="/home"
            className="text-xl font-semibold hover:text-gray-300 transition duration-300"
          >
            <img src={logo} alt="College Logo" className="h-12 logo" />
          </Link>
        </div>

        {/* Right Section (Links and Dropdown) */}
        <div className="flex gap-2 space-x-8">
          <Link
            to="/home"
            className="nav-link text-lg hover:text-gray-300 transition duration-300"
          >
            Home
          </Link>
          <Dropdown />
          <Link
            to="/article"
            className="nav-link text-lg hover:text-gray-300 transition duration-300"
          >
            Article
          </Link>
          <Link
            to="/suggest"
            className="nav-link text-lg hover:text-gray-300 transition duration-300"
          >
            Suggestion
          </Link>
          <Link
            to="/profile"
            className="nav-link text-lg hover:text-gray-300 transition duration-300"
          >
            User
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
