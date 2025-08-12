import React from "react";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function Graph({ type, labels, datasets }) {
  const data = { labels, datasets };
  const commonOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: { legend: { display: type !== "bar" } },
  };
  return type === "bar" ? (
    <div className="h-56">
      <Bar data={data} options={commonOptions} />
    </div>
  ) : type === "pie" ? (
    <div className="h-56">
      <Pie data={data} options={commonOptions} />
    </div>
  ) : (
    <div className="h-60 col-span-full">
      <Line
        data={data}
        options={{
          ...commonOptions,
          tension: 0.4,
          scales: { y: { suggestedMin: -1, suggestedMax: 1 } },
        }}
      />
    </div>
  );
}
