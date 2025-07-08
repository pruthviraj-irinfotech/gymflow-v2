import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as d3 from "d3";
import './AttendanceChart.css';

const AttendanceChart = () => {
    const [currentData, setCurrentData] = useState({
        labels: ["05", "10", "15", "20", "25", "30"],
        datasets: [
            {
                label: "April",
                data: [10, 15, 25, 30, 35, 40],
                borderColor: "red",
                backgroundColor: "rgba(255, 0, 0, 0.2)",
                tension: 0.3,
                borderWidth: 2,
            },
            {
                label: "May",
                data: [15, 20, 30, 35, 40, 50],
                borderColor: "yellow",
                backgroundColor: "rgba(255, 255, 0, 0.2)",
                tension: 0.3,
                borderWidth: 2,
            },
            {
                label: "June",
                data: [20, 25, 35, 40, 45, 50],
                borderColor: "brown",
                backgroundColor: "rgba(165, 42, 42, 0.2)",
                tension: 0.3,
                borderWidth: 2,
            },
        ],
    });

    const width = 600;
    const height = 400;
    const margin = { top: 10, right: 10, bottom: 140, left: 60 };  // Increased bottom margin for more space

    const xScale = d3
        .scaleLinear()
        .domain([0, currentData.labels.length - 1])
        .range([margin.left, width - margin.right]);

    const yScale = d3
        .scaleLinear()
        .domain([0, 50])
        .range([height - margin.bottom, margin.top]);

    const line = d3
        .line()
        .x((d, i) => xScale(i))
        .y((d) => yScale(d))
        .curve(d3.curveCardinal);

    const paths = currentData.datasets.map((dataset) => line(dataset.data));

    return (
        <div>
            {/* Modal content with inline CSS for black background */}
            <div style={{ padding: "60px", borderRadius: "8px", height: "600px" }}>
                <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}>

                    {/* X-axis Label moved to the end of the X-axis */}
                    <text
                        x={width - margin.right - 10}
                        y={height - margin.bottom + 30}
                        textAnchor="middle"
                        fill="white"
                        fontSize="15"
                    >
                        Days
                    </text>

                    {/* Y-axis Label */}
                    <text
                        x={-height / 8}
                        y={margin.left - 40}
                        textAnchor="middle"
                        fill="white"
                        fontSize="15"
                        transform="rotate(-90)"
                    >
                        No. of Members
                    </text>

                    {/* Lines */}
                    {paths.map((pathData, idx) => (
                        <motion.path
                            key={idx}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            d={pathData}
                            fill="none"
                            stroke={currentData.datasets[idx].borderColor}
                            strokeWidth="2"
                        />
                    ))}

                    {/* Circles */}
                    {currentData.datasets.map((dataset, idx) =>
                        dataset.data.map((d, i) => (
                            <motion.circle
                                key={`${idx}-${i}`}
                                r="5"
                                cx={xScale(i)}
                                cy={yScale(d)}
                                fill={dataset.borderColor}
                                strokeWidth={2}
                                stroke="white"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.2, duration: 0.5 }}
                            />
                        ))
                    )}

                    {/* Y-axis */}
                    {yScale.ticks(5).map((tick, index) => (
                        <g key={tick} transform={`translate(0, ${yScale(tick)})`}>
                            <line
                                x1={margin.left}
                                x2={width - margin.right}
                                stroke={index === 0 ? "white" : "#444"}
                                strokeDasharray={index === 0 ? "none" : "1,3"}
                            />
                            <text
                                x={margin.left - 10}
                                dy="0.32em"
                                textAnchor="end"
                                fill="white"
                                fontSize="10"
                            >
                                {tick}
                            </text>
                        </g>
                    ))}

                    {/* X-axis */}
                    {currentData.labels.map((label, i) => (
                        <g key={i} transform={`translate(${xScale(i)}, ${height - margin.bottom})`}>
                            <line
                                y1={0}
                                y2={margin.top - height}
                                stroke={i === 0 ? "white" : "#444"}
                                strokeDasharray={i === 0 ? "none" : "1,3"}
                            />
                            <text
                                y={15}
                                textAnchor="middle"
                                fill="white"
                                fontSize="10"
                            >
                                {label}
                            </text>
                        </g>
                    ))}

                    {/* Month Labels Below X-axis with gap between them and corresponding horizontal color lines */}
                    <g>
                        <text
                            x={width / 4}
                            y={height - margin.bottom + 40}  // Increased vertical offset for gap
                            textAnchor="middle"
                            fill="white"
                            fontSize="12"
                        >
                            April
                        </text>
                        <line
                            x1={width / 6}
                            x2={width / 3}
                            y1={height - margin.bottom + 50}  // Horizontal line for April with gap
                            y2={height - margin.bottom + 50}
                            stroke="red"
                            strokeWidth="8"
                        />
                    </g>

                    <g>
                        <text
                            x={width / 2.5}
                            y={height - margin.bottom + 40}  // Increased vertical offset for gap
                            textAnchor="middle"
                            fill="white"
                            fontSize="12"
                        >
                            May
                        </text>
                        <line
                            x1={width / 3}
                            x2={width / 2}
                            y1={height - margin.bottom + 50}  // Horizontal line for May with gap
                            y2={height - margin.bottom + 50}
                            stroke="yellow"
                            strokeWidth="8"
                        />
                    </g>
                    <g>
                        <text
                            x={3 * width / 5}
                            y={height - margin.bottom + 40}  // Increased vertical offset for gap
                            textAnchor="middle"
                            fill="white"
                            fontSize="12"
                        >
                            June
                        </text>
                        <line
                            x1={width / 2}
                            x2={3 * width / 4}
                            y1={height - margin.bottom + 50}  // Horizontal line for June with gap
                            y2={height - margin.bottom + 50}
                            stroke="brown"
                            strokeWidth="8"
                        />
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default AttendanceChart;
