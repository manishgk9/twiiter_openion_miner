import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { BsFillEyeFill, BsFillEyeSlashFill } from "react-icons/bs";
export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const state = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);
  function onEayeIconClick() {
    if (isShowPassword) {
      setIsShowPassword(false);
    } else {
      setIsShowPassword(true);
    }
  }
  function handlelogin(e) {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!password) {
      alert("Please enter a password.");
      return;
    }
    dispatch(login({ email, password })).then(() => {
      navigate("/analyse-sentiment");
    });
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4 font-['Poppins']">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
          Login to Your Account
        </h2>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="relative">
            <input
              type={isShowPassword ? "text" : "password"}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {isShowPassword ? (
              <BsFillEyeFill
                onClick={onEayeIconClick}
                size={28}
                color="grey"
                className="absolute inset-y-0 m-auto right-0 pr-3 flex items-center"
              />
            ) : (
              <BsFillEyeSlashFill
                onClick={onEayeIconClick}
                size={28}
                color="grey"
                className="absolute inset-y-0 m-auto right-0 pr-3 flex items-center"
              />
            )}
          </div>
          {state.isLoading ? (
            <div className="flex justify-center items-center w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800">
              <div className="animate-spin rounded-full h-7 w-7 border-t-4 border-b-4 border-white"></div>
            </div>
          ) : (
            <button
              className="w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800"
              onClick={(e) => handlelogin(e)}
            >
              Login
            </button>
          )}
        </div>
        <div className="text-center mt-4 text-sm">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </div>
        <div className="text-center mt-2 text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
