import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateLoginStatus } from "../features/authSlice";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      dispatch(updateLoginStatus(true));
    }
  }, []);

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <header className="bg-blue-900 text-white py-4 px-6 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide">
          Twitter Sentiment Miner
        </h1>

        {/* Mobile menu toggle button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Navigation links */}
        <nav
          className={`absolute md:static top-full left-0 w-full md:w-auto bg-blue-900 md:bg-transparent px-6 md:px-0 py-4 md:py-0 transition-all duration-300 ease-in-out ${
            menuOpen ? "block" : "hidden"
          } md:flex md:space-x-6 text-sm font-medium`}
        >
          <NavLink
            to="/"
            className="block py-2 md:py-0 hover:underline hover:text-blue-300"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/analyse-sentiment"
            className="block py-2 md:py-0 hover:underline hover:text-blue-300"
            onClick={() => setMenuOpen(false)}
          >
            Analyse Sentiment
          </NavLink>
          <NavLink
            to="/track-user"
            className="block py-2 md:py-0 hover:underline hover:text-blue-300"
            onClick={() => setMenuOpen(false)}
          >
            Track User
          </NavLink>
          <NavLink
            to="/result"
            className="block py-2 md:py-0 hover:underline hover:text-blue-300"
            onClick={() => setMenuOpen(false)}
          >
            Results
          </NavLink>

          {isAuthenticated ? (
            <NavLink
              to="/dashboard"
              className="block py-2 md:py-0 hover:underline hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className="block py-2 md:py-0 hover:underline hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
