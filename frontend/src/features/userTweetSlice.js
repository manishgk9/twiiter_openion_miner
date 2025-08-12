import { createSlice } from "@reduxjs/toolkit";
import { getUserTweets } from "./api";
const userTweetSlice = createSlice({
  name: "usertweet",
  initialState: {
    loading: false,
    error: "",
    usertweetData: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserTweets.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserTweets.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(getUserTweets.fulfilled, (state, action) => {
        (state.loading = false),
          (state.usertweetData = action.payload),
          (state.error = "");
      });
  },
});

export default userTweetSlice.reducer;
