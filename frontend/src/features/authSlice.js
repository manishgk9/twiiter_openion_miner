import { createSlice } from "@reduxjs/toolkit";
import {
  login,
  register,
  logout,
  getUser,
  verifyOtp,
  reSendOtp,
  forgotPassword,
  verifyForgotOtp,
  resetPassword,
} from "./api";
const authSlice = createSlice({
  name: "auth",
  initialState: {
    accessToken: localStorage.getItem("accessToken"),
    refreshToken: localStorage.getItem("refreshToken"),
    user: {
      username: localStorage.getItem("username") || null,
      email: localStorage.getItem("email") || null,
    },
    status: "idle",
    isLoading: false,
    error: null,
    isAuthenticated: !!localStorage.getItem("accessToken"),
    isSuccess: false,
    otpemail: null,
  },
  reducers: {
    updateLoginStatus: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accessToken = action.payload.access;
        state.refreshToken = action.payload.refresh;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Login failed";
      })
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const requestBody = action.meta.arg;
        state.otpemail = requestBody.email;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "register failed";
      })
      // otp resend
      .addCase(reSendOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(reSendOtp.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.error = null;
      })
      .addCase(reSendOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Resend otp failed";
      })
      //
      .addCase(logout.fulfilled, (state) => {
        state.accessToken = null;
        state.refreshToken = null;
        state.user = null;
        state.isAuthenticated = false;
      })
      // get  user
      .addCase(getUser.fulfilled, (state, action) => {
        const { username, email } = action.payload;
        localStorage.setItem("username", username);
        localStorage.setItem("email", email);
        state.user = { username, email };
      })
      // otp verify
      .addCase(verifyOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(verifyOtp.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.error = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "OTP verification failed";
      })

      // forgot password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Forgot password failed";
      })
      // forgototp
      .addCase(verifyForgotOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(verifyForgotOtp.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.error = null;
      })
      .addCase(verifyForgotOtp.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.message || "Forgot password OTP verify failed";
      })
      // reset password
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.error = null;
      })
      .addCase(resetPassword.rejected, (state) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Forgot password reset failed";
      });
  },
});
export const { updateLoginStatus } = authSlice.actions;
export default authSlice.reducer;
