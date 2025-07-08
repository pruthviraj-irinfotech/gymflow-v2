import React, { useEffect, useRef } from "react";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

const MultiSeriesPieChart = ({ junePercentage, mayPercentage }) => {
  const chartRef = useRef(null);
  const myChartRef = useRef(null);

  useEffect(() => {
    const ctx = myChartRef.current.getContext("2d");

    const juneAngle = (junePercentage / 100) * 360;
    const mayAngle = (mayPercentage / 100) * 360;
    const progressAngle = (juneAngle + mayAngle) / 2;

    const data = {
      labels: ["Progress", "May 2024 (Last Month)", "June 2024 (This Month)"],
      datasets: [
        {
          backgroundColor: ["#f6e0d8"], // Off-white for "June 2024 (This Month)" - Outer Circle
          borderColor: ["#f6e0d8"],
          hoverBackgroundColor: ["#f6e0d8"],
          data: [junePercentage], // Percentage coverage for the outer circle
          circumference: juneAngle, // Angle in radians
        },
        {
          backgroundColor: ["#F9B330"], // Yellow for "May 2024 (Last Month)" - Middle Circle
          borderColor: ["#F9B330"],
          hoverBackgroundColor: ["#F9B330"],
          data: [mayPercentage], // Percentage coverage for the middle circle
          circumference: mayAngle, // Angle in radians
        },
        {
          backgroundColor: ["#94471A"], // Dark orange for "Progress" - Inner Circle
          borderColor: ["#94471A"],
          hoverBackgroundColor: ["#94471A"],
          data: [(junePercentage + mayPercentage) / 2], // Combined percentage for progress
          circumference: progressAngle, // Angle in radians
        },
      ],
    };

    const config = {
      type: "doughnut",
      data: data,
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return (
                  context.chart.data.labels[context.dataIndex] +
                  ": " +
                  context.formattedValue +
                  "%"
                );
              },
            },
          },
        },
        cutout: 0, // Remove the hole in the center of the doughnut chart
      },
    };

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(ctx, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [junePercentage, mayPercentage]); // Re-render chart when percentage values change

  return (
    <>
      <canvas ref={myChartRef} id="myChart"></canvas>
    </>
  );
};

export default MultiSeriesPieChart;
