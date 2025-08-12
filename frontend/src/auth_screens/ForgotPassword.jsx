import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  forgotPassword,
  verifyForgotOtp,
  resetPassword,
} from "../features/api";

export function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateEmail = () => {
    if (!formData.email) return "Email is required";
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(formData.email)) return "Invalid email format";
    return "";
  };

  const validateOtp = () => {
    if (!formData.otp) return "OTP is required";
    if (formData.otp.length !== 6) return "OTP must be 6 digits";
    return "";
  };

  const validatePasswords = () => {
    const { newPassword, confirmPassword } = formData;
    if (!newPassword || !confirmPassword)
      return "Both password fields are required";
    if (newPassword.length < 6) return "Password must be at least 6 characters";
    if (newPassword !== confirmPassword) return "Passwords do not match";
    return "";
  };

  const handleSubmit = async () => {
    let errorMsg = "";

    if (step === 1) {
      errorMsg = validateEmail();
      if (errorMsg) return setErrors({ email: errorMsg });

      const res = await dispatch(forgotPassword({ email: formData.email }));
      if (forgotPassword.fulfilled.match(res)) {
        setStep(2);
      }
    }

    if (step === 2) {
      errorMsg = validateOtp();
      if (errorMsg) return setErrors({ otp: errorMsg });

      const res = await dispatch(
        verifyForgotOtp({
          email: formData.email.trim(),
          otp: formData.otp.trim(),
        })
      );
      if (verifyForgotOtp.fulfilled.match(res)) {
        setStep(3);
      }
    }

    if (step === 3) {
      errorMsg = validatePasswords();
      if (errorMsg)
        return setErrors({
          newPassword: errorMsg,
          confirmPassword: errorMsg,
        });

      const res = await dispatch(
        resetPassword({
          email: formData.email.trim(),
          newPassword: formData.newPassword.trim(),
          confirmPassword: formData.confirmPassword.trim(),
        })
      );
      if (resetPassword.fulfilled.match(res)) {
        alert("Password reset successful!");
        navigate("/login");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4 font-['Poppins']">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
          {step === 1
            ? "Forgot Password"
            : step === 2
            ? "Verify OTP"
            : "Reset Password"}
        </h2>

        {error && (
          <div className="text-center text-red-600 text-sm mb-2">{error}</div>
        )}

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {step === 1 && (
            <>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter OTP"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.otp && (
                <p className="text-sm text-red-500">{errors.otp}</p>
              )}
            </>
          )}

          {step === 3 && (
            <>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="New Password"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.newPassword && (
                <p className="text-sm text-red-500">{errors.newPassword}</p>
              )}

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">{errors.confirmPassword}</p>
              )}
            </>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className={`w-full py-3 rounded text-white ${
              isLoading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-700 hover:bg-blue-800"
            }`}
          >
            {isLoading
              ? "Processing..."
              : step === 1
              ? "Send OTP"
              : step === 2
              ? "Verify OTP"
              : "Reset Password"}
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          Remembered your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
