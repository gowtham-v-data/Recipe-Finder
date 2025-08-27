import React, { useState } from "react";
import { FaUtensils, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom"; 

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Recipes", path: "/recipes" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-blue-600 shadow-2xl rounded-b-2xl">
      <div className="flex justify-between items-center px-10 py-4">
        <div className="flex items-center space-x-2 cursor-pointer hover:scale-105 transition-transform duration-300">
          <FaUtensils className="text-white text-3xl drop-shadow-lg" />
          <h1 className="text-white font-extrabold text-2xl tracking-wide drop-shadow-lg">
            Recipe Finder
          </h1>
        </div>

        <ul className="hidden md:flex space-x-8 text-white font-semibold">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className={`relative cursor-pointer transition duration-300 px-2 py-1 hover:text-yellow-100 group`}
            >
              <Link
                to={link.path}
                className="group-hover:underline group-hover:underline-offset-8 transition-all duration-300"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars />
        </button>
      </div>

      {menuOpen && (
        <ul className="md:hidden flex flex-col items-center bg-blue-600 py-4 space-y-4 text-white font-semibold rounded-b-2xl shadow-lg animate-fade-in-down">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="cursor-pointer transition duration-300 hover:text-yellow-100"
            >
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
