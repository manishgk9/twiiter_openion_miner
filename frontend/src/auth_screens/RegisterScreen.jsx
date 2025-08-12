import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BsFillEyeFill, BsFillEyeSlashFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../features/api";

export function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isSuccess } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [error1, setError1] = useState("");

  useEffect(() => {
    if (isSuccess) {
      navigate("/verify-otp", { state: formData });
    }
    if (error) {
      setError1(error);
    }
  }, [isSuccess, error, navigate]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const togglePasswordVisibility = () => {
    setIsShowPassword((prev) => !prev);
  };

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleSubmit = () => {
    setError1("");
    const { username, email, password } = formData;

    if (!username || !email || !password) {
      setError1("All fields are required.");
      return;
    }
    if (!validateEmail(email)) {
      setError1("Invalid email format.");
      return;
    }
    if (!validatePassword(password)) {
      setError1("Password must be at least 6 characters.");
      return;
    }

    dispatch(register(formData));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4 font-['Poppins']">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
          Create Account
        </h2>

        {error1 && (
          <div className="text-red-600 text-sm mb-4 text-center">{error1}</div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="relative">
            <input
              type={isShowPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {isShowPassword ? (
              <BsFillEyeFill
                onClick={togglePasswordVisibility}
                size={24}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              />
            ) : (
              <BsFillEyeSlashFill
                onClick={togglePasswordVisibility}
                size={24}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              />
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className={`w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800 ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </button>
        </div>

        <div className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
