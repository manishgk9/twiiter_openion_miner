import React from "react";
import { Link } from "react-router-dom";

export function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4 font-['Poppins']">
      <div className="max-w-lg w-full bg-white p-10 rounded-2xl shadow text-center">
        <h1 className="text-6xl font-extrabold text-blue-700 mb-2">401</h1>
        <p className="text-2xl font-semibold text-gray-700 mb-4">
          Unauthorized Access
        </p>
        <p className="text-gray-600 mb-6">
          You don't have permission to access this page. Please login or contact
          the admin if this is a mistake.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Go to Login
          </Link>
          <Link
            to="/"
            className="bg-gray-200 text-gray-800 px-5 py-3 rounded-lg hover:bg-gray-300 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
