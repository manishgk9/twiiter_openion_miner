import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { use } from "react";

const API_BASE = "http://localhost:8000";

// Axios instance
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: Add access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: Refresh token if expired
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Prevent infinite retry loop
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem("refreshToken")
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const res = await axios.post(`${API_BASE}/auth/token/refresh/`, {
          refresh: refreshToken,
        });

        const newAccess = res.data.access;
        localStorage.setItem("accessToken", newAccess);
        api.defaults.headers.common["Authorization"] = `Bearer ${newAccess}`;
        originalRequest.headers["Authorization"] = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// --- Thunks ---

// Login
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/token/`, {
        email,
        password,
      });

      const { access, refresh } = res.data;
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      return { access, refresh };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Login failed");
    }
  }
);

// Register
export const register = createAsyncThunk(
  "auth/register",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/register/`, {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Register failed");
    }
  }
);
// otp
export const verifyOtp = createAsyncThunk(
  "auth/verify-otp",
  async ({ email, otp }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/verify-otp/`, {
        email: email,
        otp: otp,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "otp verify failed"
      );
    }
  }
);
// forgot - password
export const forgotPassword = createAsyncThunk(
  "auth/forgot-password",
  async ({ email }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/forgot-password/`, {
        email: email,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Forgot password failed"
      );
    }
  }
);
// forgot pass otp verify
export const verifyForgotOtp = createAsyncThunk(
  "auth/verify-reset-otp",
  async ({ email, otp }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/verify-reset-otp/`, {
        email: email,
        otp: otp,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Forgot password OTP verify failed"
      );
    }
  }
);
// Forgot password reset
export const resetPassword = createAsyncThunk(
  "auth/reset-password",
  async ({ email, newPassword, confirmPassword }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/reset-password/`, {
        email: email,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Reset password failed"
      );
    }
  }
);
// rsendotp
export const reSendOtp = createAsyncThunk(
  "auth/resend-otp",
  async ({ email }, thunkAPI) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/resend-otp/`, {
        email: email,
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "otp resending failed"
      );
    }
  }
);

// Logout
export const logout = createAsyncThunk("auth/logout", async () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("username");
  localStorage.removeItem("email");
});
// Get user
export const getUser = createAsyncThunk("auth/user", async (_, thunkAPI) => {
  try {
    const response = await api.get(`${API_BASE}/auth/user/`);
    const data = response.data;
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data);
  }
});

// geting trending hastags
export const getTrendingHashtags = createAsyncThunk(
  "api/trending-hashtags",
  async (_, thunkAPI) => {
    try {
      const response = await api.get(`${API_BASE}/api/trending-hashtags`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Get tweets by hashtag
export const getTweetsByHashtag = createAsyncThunk(
  "api/trending-hashtags-tweets",
  async ({ hashtag }, thunkAPI) => {
    try {
      const response = await api.post(
        `${API_BASE}/api/trending-hashtags-tweets/`,
        {
          keyword: hashtag,
        }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
// get search user
export const getSearchUser = createAsyncThunk(
  "api/get-user-info",
  async ({ username }, thunkAPI) => {
    try {
      const response = await api.post(`${API_BASE}/api/get-user-info/`, {
        username: username,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// getsentiment analysis
export const getSentimentAnalysis = createAsyncThunk(
  "api/find-tweets-sentiments",
  async (data, thunkAPI) => {
    try {
      const response = await api.post(
        `${API_BASE}/api/find-tweets-sentiments`,
        data
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const getUserTweets = createAsyncThunk(
  "api/get-user-tweets",
  async (data, thunkAPI) => {
    try {
      const response = await api.post(`${API_BASE}/api/get-user-tweets`, {
        username: data,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
export default api;
