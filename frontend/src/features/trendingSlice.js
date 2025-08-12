import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTrendingHashtags } from "./api";
const trendingSlice = createSlice({
  name: "trending",
  initialState: {
    list: [],
    isLoading: false,
    error: null,
    fetched: false,
  },
  reducers: {
    clearTrending(state) {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTrendingHashtags.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getTrendingHashtags.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload;
        state.fetched = true;
      })
      .addCase(getTrendingHashtags.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearTrending } = trendingSlice.actions;
export default trendingSlice.reducer;
