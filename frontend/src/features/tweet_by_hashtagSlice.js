import { createSlice } from "@reduxjs/toolkit";
import { getTweetsByHashtag, getSearchUser } from "./api";

const tweetByHashtagSlice = createSlice({
  name: "tweetByHashtag",
  initialState: {
    tweet_list: [],
    isLoading: false,
    error: null,
    search_user_list: [],
  },
  reducers: {
    cleanTweetByHashtag: (state) => {
      state.tweet_list = [];
      state.isLoading = false;
      state.search_user_list = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTweetsByHashtag.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getTweetsByHashtag.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tweet_list = action.payload;
      })
      .addCase(getTweetsByHashtag.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      // search user
      .addCase(getSearchUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSearchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.search_user_list = action.payload;
      })
      .addCase(getSearchUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { cleanTweetByHashtag } = tweetByHashtagSlice.actions;
export default tweetByHashtagSlice.reducer;
