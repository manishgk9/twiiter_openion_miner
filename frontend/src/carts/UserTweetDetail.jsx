import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getSentimentAnalysis } from "../features/api";
const UserTweetDetail = ({ data }) => {
  const dispatch = useDispatch();
  const nevigate = useNavigate();
  const user_state = useSelector((state) => state.getUserTweet);
  function onAnalyse() {
    const output = data.flatMap((user) =>
      user.tweets.map((t, index) => ({
        tweet_id: `${user.screen_name}_${index}`, // dummy id if not provided
        user_name: user.name || "Unknown User",
        profile_url: `https://twitter.com/${user.screen_name || "unknown"}`,
        tweet: t.tweet || "No content available",
        posted_time: t.created_at
          ? new Date(t.created_at).toISOString()
          : new Date().toISOString(),
        is_sensitive: t.is_sensitive ?? false,
        place: t.place || "N/A",
        reply_count: t.reply_count ?? 0,
        views: t.view_count ? Number(t.view_count) : 0,
      }))
    );
    console.log(output);
    dispatch(getSentimentAnalysis(output)).then(() => {
      setTimeout(() => {
        nevigate("/result");
      }, 1200);
    });
  }
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4 mt-10 w-full">
        {data.map((user, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-4 mb-6 border border-gray-200"
          >
            {/* User Info */}
            <div className="flex items-center justify-between border-b pb-2 mb-3">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {user.name}
                </h2>
                <p className="text-sm text-gray-500">@{user.screen_name}</p>
              </div>
            </div>

            {/* Tweets */}
            <div className="space-y-4">
              {user.tweets.map((tweet, tIndex) => (
                <div
                  key={tIndex}
                  className="bg-gray-50 p-3 rounded-xl border border-gray-100"
                >
                  <p className="text-gray-800">{tweet.tweet}</p>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>{tweet.created_at}</span>
                    <span>
                      👀 {tweet.view_count !== null ? tweet.view_count : "N/A"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        disabled={user_state.loading}
        className="bg-blue-400 p-2 text-gray-200 rounded hover:bg-blue-500"
        onClick={onAnalyse}
      >
        {user_state.loading ? "loading wait" : "Analyse tweets"}
      </button>
    </div>
  );
};

export default UserTweetDetail;
