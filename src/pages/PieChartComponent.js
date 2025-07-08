import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, Tooltip, Legend } from "chart.js";

ChartJS.register(Tooltip, Legend);

const PieChartComponent = () => {
  const data = {
    labels: [
      "Overall Yay",
      "Overall Nay",
      "Group A Yay",
      "Group A Nay",
      "Group B Yay",
      "Group B Nay",
      "Group C Yay",
      "Group C Nay",
    ],
    datasets: [
      {
        backgroundColor: ["#AAA", "#777"],
        data: [21, 79],
      },
      {
        backgroundColor: ["hsl(0, 100%, 60%)", "hsl(0, 100%, 35%)"],
        data: [33, 67],
      },
      {
        backgroundColor: ["hsl(100, 100%, 60%)", "hsl(100, 100%, 35%)"],
        data: [20, 80],
      },
      {
        backgroundColor: ["hsl(180, 100%, 60%)", "hsl(180, 100%, 35%)"],
        data: [10, 90],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          generateLabels: function (chart) {
            const original =
              ChartJS.overrides.pie.plugins.legend.labels.generateLabels;
            const labelsOriginal = original.call(this, chart);

            let datasetColors = chart.data.datasets.map(function (e) {
              return e.backgroundColor;
            });
            datasetColors = datasetColors.flat();

            labelsOriginal.forEach((label) => {
              label.datasetIndex = (label.index - (label.index % 2)) / 2;
              label.hidden = !chart.isDatasetVisible(label.datasetIndex);
              label.fillStyle = datasetColors[label.index];
            });

            return labelsOriginal;
          },
        },
        onClick: function (mouseEvent, legendItem, legend) {
          const index = legendItem.datasetIndex;
          const ci = legend.chart;
          const meta = ci.getDatasetMeta(index);

          // See controller.isDatasetVisible comment
          meta.hidden = !ci.isDatasetVisible(index);
          ci.update();
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const labelIndex = context.datasetIndex * 2 + context.dataIndex;
            return (
              context.chart.data.labels[labelIndex] +
              ": " +
              context.formattedValue
            );
          },
        },
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default PieChartComponent;
