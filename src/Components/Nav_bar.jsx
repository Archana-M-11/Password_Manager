// NavBar.jsx
import React from 'react';

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-purple-500 via-pink-400 to-red-400 shadow-lg p-2 flex items-center justify-between">
      {/* Logo & Site Name */}
      <div className="flex items-center">
        <img
          src="/icon.png"
          alt="Logo"
          className="w-12 h-12 rounded-full shadow-md mr-3"
        />
        <span className="font-extrabold text-2xl text-white tracking-wide drop-shadow-md">
          PassGuard Vault
        </span>
      </div>

      {/* Navigation Links */}
      <ul className="flex space-x-8 text-lg font-semibold text-white items-center">
        <li className="cursor-pointer hover:bg-white/20 hover:font-bold px-3 py-1 rounded transition">
          Home
        </li>
        <li className="cursor-pointer hover:bg-white/20 hover:font-bold px-3 py-1 rounded transition">
          About
        </li>
        {/* GitHub Button */}
        <li>
          <a
            href="https://github.com/your-github-repo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-green-700 my-2 rounded-full text-white px-4 py-1 hover:bg-green-800 transition font-bold"
          >
            <img
              className="invert w-8 h-8 p-1 mr-2"
              src="/github.svg"
              alt="github logo"
            />
            <span className="font-bold px-1">GitHub</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
