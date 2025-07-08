import React from "react";
import MultiSeriesPieChart from "../pages/MultiSeriesPieChart.js";

const Report = ({ junePercentage, mayPercentage }) => {
  return (
    <div className="report-container">
      <div className="chart-block">
        <div className="chart-wrapper">
          <MultiSeriesPieChart
            junePercentage={junePercentage}
            mayPercentage={mayPercentage}
          />
        </div>
      </div>
      <div className="report-explain-block">
        <div className="color-dots">
          <div className="dot-container">
            <span className="dot brown"></span>
            <span className="label">Progress</span>
          </div>
          <div className="dot-container">
            <span className="dot yellow"></span>
            <span className="label">May 2024 (Last Month)</span>
          </div>
          <div className="dot-container">
            <span className="dot antiquewhite"></span>
            <span className="label">June 2024 (This Month)</span>
          </div>
        </div>
        <div className="revenue-block">
          <span>Growth Rate: </span>
          <span>Montly Revenue: </span>
          <span>Yearly Revenue: </span>
        </div>
      </div>
    </div>
  );
};

export default Report;
