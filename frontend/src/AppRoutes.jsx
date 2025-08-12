import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import HomeScreen from "./components/HomeScreen";
import AnalyseSentimentPage from "./components/AnalyseSentiment";
import TrackUserPage from "./components/TrackUserPage";
import DashboardPage from "./components/Dashboard";
import { LoginPage } from "./auth_screens/LoginScreen";
import { RegisterPage } from "./auth_screens/RegisterScreen";
import { ForgotPasswordPage } from "./auth_screens/ForgotPassword";
import { ErrorPage } from "./components/ErrorPage";
import Navbar from "./components/Navbar";
import { PrivateRoute, PublicRoute } from "./Routes";
import { VerifyOtpPage } from "./auth_screens/OtpVerificationPage";
import SentimentAnalyzeResult from "./components/SentimentAnalyzeResult";
export default function AppRoutes() {
  const location = useLocation();
  const hideNavbarOn = ["/dashboard"];

  return (
    <>
      {!hideNavbarOn.includes(location.pathname) && <Navbar />}

      <Routes>
        {/* Auth */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/result"
          element={
            <PrivateRoute>
              <SentimentAnalyzeResult />
            </PrivateRoute>
          }
        />
        <Route
          path="/verify-otp"
          element={
            <PublicRoute>
              <VerifyOtpPage />
            </PublicRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicRoute>
              <ForgotPasswordPage />
            </PublicRoute>
          }
        />

        {/* Core */}
        <Route path="/" element={<HomeScreen />} />
        <Route
          path="/analyse-sentiment"
          element={
            <PrivateRoute>
              <AnalyseSentimentPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/track-user"
          element={
            <PrivateRoute>
              <TrackUserPage />
            </PrivateRoute>
          }
        />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}
