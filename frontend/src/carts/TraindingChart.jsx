import React from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function parseCount(str) {
  if (str === null) {
    str = "100";
  }
  const nums = str.match(/[\d.,Kk]+/);
  if (!nums) return 0;
  let val = nums[0].replace(",", "");
  if (/K$/i.test(val)) return parseFloat(val) * 1000;
  return parseFloat(val);
}

export default function TrendingCharts({ trends }) {
  const labels = trends.map((t) => t.trend);
  const values = trends.map((t) => parseCount(t.tweets_count));

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
  };

  const barData = {
    labels,
    datasets: [
      { label: "Posts", data: values, backgroundColor: "rgba(37,99,235,0.6)" },
    ],
  };

  return (
    <div className="grid md:grid-cols-1 gap-5 h-min">
      <div className="min-w-0 h-100 bg-white p-4 rounded shadow">
        <Bar data={barData} options={commonOptions} />
      </div>
    </div>
  );
}
