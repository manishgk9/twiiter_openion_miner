import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const lineChartRef = useRef(null);
  const barChartRef = useRef(null);
  const nevigate = useNavigate();
  function clickHandle() {
    nevigate("/analyse-sentiment");
  }
  useEffect(() => {
    const lineCtx = lineChartRef.current?.getContext("2d");
    const barCtx = barChartRef.current?.getContext("2d");

    let lineChartInstance;
    let barChartInstance;

    if (lineCtx) {
      lineChartInstance = new Chart(lineCtx, {
        type: "line",
        data: {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [
            {
              label: "Sentiment Score",
              data: [0.2, 0.5, -0.1, 0.3, 0.8, -0.3, 0.4],
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59, 130, 246, 0.2)",
              tension: 0.4,
            },
          ],
        },
      });
    }

    if (barCtx) {
      barChartInstance = new Chart(barCtx, {
        type: "bar",
        data: {
          labels: ["Positive", "Neutral", "Negative"],
          datasets: [
            {
              label: "Tweet Count",
              data: [120, 90, 50],
              backgroundColor: ["#10b981", "#facc15", "#ef4444"],
            },
          ],
        },
      });
    }

    return () => {
      lineChartInstance?.destroy();
      barChartInstance?.destroy();
    };
  }, []);

  return (
    <div className="bg-gray-50 text-gray-800 font-['Poppins',sans-serif]">
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      <section
        id="home"
        className="bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 py-32 text-center relative overflow-hidden"
      >
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold text-blue-900 leading-tight">
            Unlock the Power of Twitter Sentiment Minor
          </h2>
          <p className="mt-6 text-lg md:text-xl text-blue-800 max-w-2xl mx-auto">
            Analyze public sentiment in real-time with cutting-edge AI
            technology and beautiful visualizations.
          </p>
          <button
            onClick={clickHandle}
            className="mt-10 px-8 py-4 bg-blue-700 text-white text-lg rounded-lg shadow-lg hover:bg-blue-800 transition"
          >
            Get Started Now
          </button>
        </div>
      </section>

      <section id="features" className="py-24 bg-white text-center">
        <h3 className="text-4xl font-bold text-blue-800 mb-12">
          🚀 Powerful Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 container mx-auto px-6">
          <div className="p-8 bg-gray-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="font-bold text-xl mb-3 text-blue-700">
              📊 Sentiment Analysis
            </h4>
            <p className="text-gray-600">
              Real-time classification of tweets into Positive, Negative, or
              Neutral categories.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="font-bold text-xl mb-3 text-blue-700">
              🔥 Trending Topics
            </h4>
            <p className="text-gray-600">
              Stay updated on the latest Twitter trends and their emotional
              tone.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="font-bold text-xl mb-3 text-blue-700">
              📈 Visual Dashboards
            </h4>
            <p className="text-gray-600">
              Explore sentiment data through interactive charts and graphs.
            </p>
          </div>
        </div>
      </section>

      <section id="graphs" className="py-24 bg-blue-50">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center text-blue-800 mb-12">
            📊 Sentiment Visualizations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-lg font-semibold text-blue-700 mb-4">
                Line Chart
              </h4>
              <canvas ref={lineChartRef}></canvas>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-lg font-semibold text-blue-700 mb-4">
                Bar Chart
              </h4>
              <canvas ref={barChartRef}></canvas>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-white text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-blue-800 mb-8">
            📘 About This App
          </h3>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            Twitter Sentiment Miner uses custom ML models and Django to classify
            tweets and visualize sentiments with real-time updates and
            analytics.
          </p>
        </div>
      </section>

      <section id="contact" className="py-24 bg-blue-50 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-blue-800 mb-6">
            📩 Get in Touch
          </h3>
          <p className="text-gray-700 mb-2">Have questions or suggestions?</p>
          <p className="text-gray-700">
            Email us at{" "}
            <a
              href="mailto:support@sentimentminer.com"
              className="text-blue-600 underline"
            >
              emanish365@gmail.com
            </a>
          </p>
        </div>
      </section>

      <footer className="bg-blue-900 text-white text-center py-5">
        <p className="text-sm">
          &copy; 2025 Twitter Sentiment Miner — All rights reserved.
        </p>
      </footer>
    </div>
  );
}
