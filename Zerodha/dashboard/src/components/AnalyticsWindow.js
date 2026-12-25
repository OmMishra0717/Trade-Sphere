import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";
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
} from "chart.js";

import "./BuyActionWindow.css"; // Reuse the modal styling

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const AnalyticsWindow = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleClose = () => {
    generalContext.closeAnalyticsWindow();
  };

  // Mock historical data for the chart
  const data = {
    labels: ["9:15 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:30 PM"],
    datasets: [
      {
        label: `${uid} Price Trend`,
        data: Array.from({ length: 7 }, () => Math.floor(Math.random() * 50) + 100), // Random mock data
        borderColor: "#00f2fe",
        backgroundColor: "rgba(0, 242, 254, 0.2)",
        pointBorderColor: "#4facfe",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#e0e0e0"
        }
      },
      title: {
        display: true,
        text: `${uid} Daily Analytics`,
        color: "#e0e0e0"
      },
    },
    scales: {
      x: {
        ticks: { color: "#8c9baf" },
        grid: { color: "rgba(255, 255, 255, 0.05)" }
      },
      y: {
        ticks: { color: "#8c9baf" },
        grid: { color: "rgba(255, 255, 255, 0.05)" }
      }
    }
  };

  return (
    <div className="container" id="analytics-window" draggable="true" style={{ width: "50%", height: "60%", left: "25%" }}>
      <div className="regular-order">
        <div className="inputs" style={{ flexDirection: "column", height: "100%", alignItems: "center" }}>
          <Line options={options} data={data} style={{ maxHeight: "350px", width: "100%" }} />
        </div>
      </div>
      <div className="buttons">
        <span>Analytics for {uid}</span>
        <div>
          <button className="btn btn-grey" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsWindow;
