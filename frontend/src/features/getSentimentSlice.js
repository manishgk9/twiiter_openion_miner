import { createSlice } from "@reduxjs/toolkit";
import { getSentimentAnalysis } from "./api";
const getSentimentSlice = createSlice({
  name: "getSentiment",
  initialState: {
    sentimentData: null,
    isLoading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSentimentAnalysis.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSentimentAnalysis.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sentimentData = action.payload;
      })
      .addCase(getSentimentAnalysis.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default getSentimentSlice.reducer;
