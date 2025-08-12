import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { reSendOtp, verifyOtp } from "../features/api";
import { useNavigate } from "react-router-dom";

export const VerifyOtpPage = () => {
  const email = useSelector((state) => state.auth.otpemail);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(300); // 5 minutes in seconds
  if (!email) {
    navigate("/register");
  }
  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVerify = async (e) => {
    e.preventDefault();
    const result = await dispatch(verifyOtp({ email, otp }));
    if (verifyOtp.fulfilled.match(result)) {
      navigate("/login");
    } else {
      alert("Invalid OTP");
    }
  };

  const handleResend = async () => {
    const result = await dispatch(reSendOtp({ email }));
    if (reSendOtp.fulfilled.match(result)) {
      alert("OTP resent to your email.");
      setResendTimer(300); // Reset timer
    } else {
      alert("Failed to resend OTP.");
    }
  };

  const formatTimer = () => {
    const minutes = String(Math.floor(resendTimer / 60)).padStart(2, "0");
    const seconds = String(resendTimer % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Verify OTP
        </h2>
        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium"
          >
            Verify
          </button>
        </form>

        <div className="mt-4 text-sm text-gray-600 text-center">
          Didn't receive the code?
          <button
            onClick={handleResend}
            className="ml-2 text-blue-600 hover:underline disabled:text-gray-400"
            disabled={resendTimer > 0}
          >
            Resend OTP
          </button>
        </div>

        {resendTimer > 0 && (
          <div className="text-center text-xs text-gray-500 mt-1">
            You can resend OTP in{" "}
            <span className="font-medium">{formatTimer()}</span>
          </div>
        )}
      </div>
    </div>
  );
};
