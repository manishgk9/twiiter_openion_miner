import React from "react";
import UserTweets from "../components/UserTweetCompo";
import TrendingCharts from "../carts/TraindingChart";
import { useSelector } from "react-redux";

export default function AnalyseSentimentPage() {
  const trends = useSelector((state) => state.trending.list);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 font-['Poppins',sans-serif] text-gray-800">
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <main className="container mx-auto px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-800 mb-12">
          Analyze Tweet Sentiment
        </h2>
        <section className="mb-16">
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
            🔥 Trending Hashtags
          </h3>

          {/* hashtag data stuff */}
          <div className="mx-auto">
            <UserTweets />
          </div>
        </section>
        {/* )} */}

        {/* graph stuff */}
        <div className="p-2">
          <h1 className="text-2xl text-center font-bold mb-8">
            Trending Hashtags Graph
          </h1>
          <TrendingCharts trends={trends} />
        </div>
        {/* end graph stuff */}
      </main>

      <footer className="bg-blue-900 text-white text-center py-5 mt-12">
        <p className="text-sm">
          &copy; 2025 Twitter Sentiment Miner — All rights reserved.
        </p>
      </footer>
    </div>
  );
}
