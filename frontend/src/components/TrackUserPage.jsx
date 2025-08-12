import React, { useState } from "react";
import UserTweets from "../components/UserTweetCompo";
import SearchUserCompo from "./SearchUserCompo";
import { useSelector, useDispatch } from "react-redux";
import { getSearchUser, getUserTweets } from "../features/api";
import UserTweetDetail from "../carts/UserTweetDetail";

function TrackUserPage() {
  const [searchQuery, setsearchQuery] = useState("");
  const dispatch = useDispatch();
  const searchedUsers = useSelector((state) => state.tweetbyHashtag);
  const user_tweet_state = useSelector((state) => state.getUserTweet);
  const users = searchedUsers.search_user_list;
  const isLoading = searchedUsers.isLoading;
  const error = searchedUsers.error;
  function trigureSearchUser(username) {
    dispatch(getSearchUser({ username }));
  }
  function handleSearchButton() {
    if (searchQuery && searchQuery.length > 2) {
      trigureSearchUser(searchQuery);
      // alert(searchQuery);
    }
  }
  function onTrack(user) {
    console.log(user);
    dispatch(getUserTweets(user.user_id));
  }
  return (
    <div>
      <section className="bg-gradient-to-br flex flex-col justify-center items-center  text-center p-4 mt-10">
        <h1 className="text-4xl lg:text-5xl font-extrabold mb-4 text-blue-800">
          Track Any Twitter User in Seconds
        </h1>
        <p className="mb-6 max-w-xl text-gray-500 ">
          Get real-time sentiment, engagement analytics, growth graphs and more
          all with one click.
        </p>
        {isLoading ? (
          <div className="flex mx-auto justify-center item-center">
            <h2>Data is loading please wait..</h2>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input
              onChange={(e) => setsearchQuery(e.target.value)}
              type="text"
              placeholder="@username"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
            <button
              onClick={handleSearchButton}
              className="px-6 py-3 bg-blue-400 text-white rounded-lg font-semibold hover:bg-blue-5x00"
            >
              Search User
            </button>
          </div>
        )}
        {user_tweet_state.loading ? (
          <p className="text-center text-gray-500">Loading please wait</p>
        ) : user_tweet_state.usertweetData ? (
          <div className="">
            <UserTweetDetail data={user_tweet_state.usertweetData} />
          </div>
        ) : (
          <div className="c">
            {users.map((user, idx) => (
              <div key={idx}>
                <SearchUserCompo key={idx} user={user} onTrack={onTrack} />
              </div>
            ))}
          </div>
        )}
      </section>
      {users.length > 0 ? (
        ""
      ) : (
        <section className="bg-white py-12 text-center">
          <p className="mb-4">Start tracking user insights instantly</p>
          <button className="px-8 py-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500">
            Previous Tracks
          </button>
        </section>
      )}

      <footer className="bg-blue-900 text-white text-center py-5 mt-10">
        <p className="text-sm">
          &copy; 2025 Twitter Sentiment Miner — All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default TrackUserPage;
