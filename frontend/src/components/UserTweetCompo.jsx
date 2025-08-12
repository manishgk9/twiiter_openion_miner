import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getTweetsByHashtag,
  getTrendingHashtags,
  getSentimentAnalysis,
} from "../features/api";
import { useNavigate } from "react-router-dom";
import SentimentAnalyzeResult from "./SentimentAnalyzeResult";

export default function UserTweets() {
  const [showAllTags, setShowAllTags] = useState(false);
  const [showHashtagSearch, setShowHashtagSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { list, isLoading, error, fetched } = useSelector(
    (state) => state.trending
  );
  const hashtag_state = useSelector((state) => state.tweetbyHashtag);
  const sentiment_state = useSelector((state) => state.getSentiments);

  useEffect(() => {
    if (!fetched) {
      dispatch(getTrendingHashtags());
    }
  }, [dispatch, fetched]);

  const toggleShowAll = () => {
    setShowAllTags((prev) => !prev);
  };

  const onSelectTag = (hashtag) => {
    if (showHashtagSearch) {
      setShowHashtagSearch(false);
    }
    dispatch(getTweetsByHashtag({ hashtag }));
  };

  const normalizeTag = (tag) => (tag.startsWith("#") ? tag : `#${tag}`);

  const visibleTags = showAllTags ? list : list.slice(0, 7);

  const handleHashtagSearch = () => {
    if (searchQuery && searchQuery.length > 2) {
      dispatch(getTweetsByHashtag({ hashtag: searchQuery }));
      setSearchQuery("");
      setShowHashtagSearch(false);
    }
  };

  const handleAnalyseButton = () => {
    if (hashtag_state.tweet_list.length > 0) {
      const output = hashtag_state.tweet_list.map((input) => ({
        tweet_id: input.id,
        user_name: input.user_name,
        profile_url: input.profile_url,
        tweet: input.tweet,
        posted_time: new Date(input.posted_time).toISOString(),
        is_sensitive: input.is_sensitive || false,
        place: input.place || "N/A",
        reply_count: input.reply_count,
        views: input.views || 0,
      }));
      dispatch(getSentimentAnalysis(output)).then(() => {
        setTimeout(() => {
          navigate("/result");
        }, 2000);
      });
    } else {
      alert("No tweets available for analysis.");
    }
  };

  const final_page_render = () => (
    <div className="pl-8 pr-8 mb-5">
      <div className="flex flex-wrap justify-center gap-4 mb-5">
        {isLoading && <p>Loading trends…</p>}
        {error && <p className="text-red-500">Error: {error}</p>}
        {visibleTags.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelectTag(normalizeTag(item.trend))}
            className="px-4 py-2 border bg-blue-500 border-blue-600 text-white shadow hover:bg-green-700 transition"
          >
            {normalizeTag(item.trend)} {item.tweets_count}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mb-8">
        {list.length > 10 && (
          <button
            onClick={toggleShowAll}
            className="px-4 py-2 border border-gray-300 rounded shadow text-sm"
          >
            {showAllTags ? "Show Less" : "Show All"}
          </button>
        )}
        <button
          onClick={() => setShowHashtagSearch((prev) => !prev)}
          className="px-4 py-2 border border-gray-300 rounded shadow text-sm"
        >
          #Search Hashtags
        </button>
      </div>

      {showHashtagSearch && (
        <div className="max-w-xl mx-auto mb-6">
          <div className="flex items-center space-x-4">
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="#Search Hashtag"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
            {isLoading ? (
              <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                Loading..
              </button>
            ) : (
              <button
                onClick={handleHashtagSearch}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Go
              </button>
            )}
          </div>
        </div>
      )}

      {hashtag_state.isLoading ? (
        <p className="text-2xl font-bold mb-4">Loading tweets...</p>
      ) : hashtag_state.error ? (
        <p className="text-red-400 text-2xl font-bold mb-4">Loading error...</p>
      ) : showHashtagSearch ? null : (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 mb-6">
            {hashtag_state.tweet_list.map((item, i) => (
              <div
                key={item.id || i}
                className="flex flex-col h-full bg-white p-3 rounded shadow"
              >
                <div className="flex items-start space-x-3 mb-2">
                  <img
                    src={item.profile_url}
                    alt={item.user_name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <strong className="block text-gray-800 text-sm">
                      @{item.user_name}
                    </strong>
                    <span className="text-gray-500 text-xs">
                      {item.posted_time.replace("+0000", "")}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm flex-1 mb-3">
                  {item.tweet}
                </p>

                <div className="flex justify-between items-center text-gray-600 text-xs">
                  <span>👁 {item?.views ?? 0}</span>
                  <span>🐦 {item?.reply_count ?? 0}</span>
                </div>
              </div>
            ))}
          </div>

          {hashtag_state.tweet_list.length > 0 && (
            <div className="flex justify-center items-center">
              <button
                onClick={handleAnalyseButton}
                className="px-4 py-2 border bg-blue-500 border-blue-600 text-white shadow hover:bg-green-700 transition"
              >
                Analyse Tweets
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return final_page_render();
}
