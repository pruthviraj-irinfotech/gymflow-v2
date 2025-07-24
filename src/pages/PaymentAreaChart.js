
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);
// background-color: #7c4633;

function PaymentAreaChart() {
  const data = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Page Views",
        data: [5000, 7500, 8000, 6000, 9000],
        backgroundColor: "transparent",
        borderColor: "#2E50778c",
        borderWidth: 2,
        fill: "start",
      },
    ],
  };


  const options = {
    scales: {
      x: {
        grid: {
          color: "rgba(200, 200, 200, 0.5)", // Set grid line color for x-axis
          borderColor: "white", // Set border color for x-axis
        },
        ticks: {
          color: "black", // Set label color for x-axis
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Page Views",
          color: "black", // Set title color for y-axis
        },
        grid: {
          color: "rgba(200, 200, 200, 0.5)", // Set grid line color for y-axis
          borderColor: "white", // Set border color for y-axis
        },
        ticks: {
          color: "black", // Set label color for y-axis
        },
      },
    },
    layout: {
      padding: {
        left: 20,
        right: 20,
        top: 20,
        bottom: 20,
      },
    },
  };

  return (
    <div className="area-chart-container">
      <Line
        data={data}
        options={options}
        width={700}
        height={300}
        className="area-chart"
      />
    </div>
  );
}

export default PaymentAreaChart;
