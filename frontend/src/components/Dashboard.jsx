import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import imgicon from "../assets/54b19ada-d53e-4ee9-8882-9dfed1bf1396.jpg";
import { getStoredUser } from "../utils/getuser";
import { logout, getUser } from "../features/api";
import { useSelector } from "react-redux";
import {
  FaSignOutAlt,
  FaUserCircle,
  FaChartPie,
  FaHome,
  FaSearch,
} from "react-icons/fa";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (!userInfo?.username || !userInfo?.email) {
      console.log("Fetching user info from API...");
      dispatch(getUser());
    }
  }, [dispatch, userInfo]);

  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 font-['Poppins']">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-blue-900 text-white shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaChartPie className="text-white" /> Dashboard
        </h1>
        <div className="flex items-center gap-4">
          <img src={imgicon} alt="User" className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-sm font-semibold">
              {userInfo?.username || "Guest"}
            </p>
            <p className="text-xs text-blue-100">
              {userInfo?.email || "guest@example.com"}
            </p>
          </div>
          <button
            className="ml-4 bg-red-500 px-3 py-2 rounded flex items-center gap-1 hover:bg-red-600"
            onClick={handleLogout}
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </header>

      {/* Sidebar and Content */}
      <div className="grid grid-cols-1 md:grid-cols-4">
        {/* Sidebar */}
        <aside className="bg-white border-r p-4 hidden md:block">
          <nav className="space-y-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-blue-700 font-medium"
            >
              <FaHome /> Home
            </Link>
            <Link
              to="/analyse-sentiment"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            >
              <FaChartPie /> Analyse
            </Link>
            <Link
              to="/track-user"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            >
              <FaSearch /> Track User
            </Link>
          </nav>
        </aside>

        {/* Main Dashboard */}
        <main className="col-span-1 md:col-span-3 p-6">
          <h2 className="text-xl font-bold mb-4 text-blue-800">
            Welcome back , {userInfo?.username || "Guest"}!
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded shadow-md">
              <h3 className="text-lg font-semibold mb-2">
                Total Tweets Analyzed
              </h3>
              <p className="text-3xl text-blue-700 font-bold">12,453</p>
            </div>
            <div className="bg-white p-6 rounded shadow-md">
              <h3 className="text-lg font-semibold mb-2">Users Tracked</h3>
              <p className="text-3xl text-blue-700 font-bold">84</p>
            </div>
            <div className="bg-white p-6 rounded shadow-md">
              <h3 className="text-lg font-semibold mb-2">Sentiment Accuracy</h3>
              <p className="text-3xl text-green-600 font-bold">91%</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded shadow-md">
              <h4 className="text-lg font-semibold mb-4">Recent Activity</h4>
              <ul className="space-y-3 text-sm">
                <li>✅ Analysed #AI tweets</li>
                <li>✅ Tracked user @elonmusk</li>
                <li>✅ Generated Sentiment Graphs</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded shadow-md">
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-blue-600">
                <li>
                  <a href="/analyse-sentiment">→ Analyse Trending Topics</a>
                </li>
                <li>
                  <a href="/track-user">→ Track Twitter User</a>
                </li>
                <li>
                  <a href="/logout">→ Logout</a>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
