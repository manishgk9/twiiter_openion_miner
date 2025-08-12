// src/SentimentAnalyzeResult.js
import { useSelector } from "react-redux";
import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Charts = ({ tweets }) => {
  // If tweets is empty, prevent chart crash
  if (!tweets || tweets.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No sentiment data available
      </div>
    );
  }

  // Count positive & negative
  const positiveScore = tweets
    .filter((tweet) => tweet.sentiment_label === "Positive")
    .reduce((acc, tweet) => acc + tweet.sentiment_score, 0);

  const negativeScore = tweets
    .filter((tweet) => tweet.sentiment_label === "Negative")
    .reduce((acc, tweet) => acc + tweet.sentiment_score, 0);

  const barData = {
    labels: ["Positive", "Negative"],
    datasets: [
      {
        label: "Sentiment Score",
        data: [positiveScore, negativeScore],
        backgroundColor: ["green", "red"],
        borderColor: ["white", "white"],
        borderWidth: 1,
      },
    ],
  };

  const pieData = {
    labels: ["Positive", "Negative"],
    datasets: [
      {
        data: [positiveScore, negativeScore],
        backgroundColor: ["green", "red"],
        borderColor: ["white", "white"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="flex flex-col sm:flex-row justify-center space-x-0 sm:space-x-4 pt-10">
      {/* Bar Chart */}
      <div className="w-full max-w-md p-4 bg-white rounded-lg shadow-md mb-4 sm:mb-0">
        <h2 className="font-bold text-gray-500 text-center">
          Bar Chart of Sentiment Scores
        </h2>
        <div className="h-[300px]">
          <Bar
            data={barData}
            options={{
              indexAxis: "x",
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: true },
              },
            }}
          />
        </div>
      </div>

      {/* Pie Chart */}
      <div className="w-full max-w-md p-4 bg-white rounded-lg shadow-md">
        <h2 className="font-bold text-center text-gray-500">
          Pie Chart of Sentiment Distribution
        </h2>
        <div className="h-[300px]">
          <Pie
            data={pieData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: true },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

const SentimentAnalyzeResult = () => {
  const sentiment_state = useSelector((state) => state.getSentiments);
  const tweets = sentiment_state?.sentimentData || [];
  console.log(sentiment_state.sentimentData);
  console.log(tweets);
  return (
    <div>
      <h2 className="text-center p-5 text-xl text-gray-400 font-fold">
        Your Analyzed data is here.
      </h2>
      <Charts tweets={tweets} />
    </div>
  );
};

export default SentimentAnalyzeResult;
