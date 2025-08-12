import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlice";
import trendingReducer from "./features/trendingSlice";
import tweetByHashtagReducer from "./features/tweet_by_hashtagSlice";
import getSentimentReducer from "./features/getSentimentSlice";
import usertweetReducer from "./features/userTweetSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    trending: trendingReducer,
    tweetbyHashtag: tweetByHashtagReducer,
    getSentiments: getSentimentReducer,
    getUserTweet: usertweetReducer,
  },
});

export default store;
