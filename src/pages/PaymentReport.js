import React from "react";
import "../styles/theme.css";
import { FaDownload, FaPrint } from "react-icons/fa";

const PaymentReport = () => {
  const transactions = [
    {
      date: "25 June 2024",
      name: "Anup",
      particulars: "Basic-1 month",
      transactionId: "GYM-0125-MEM",
      membershipAmount: 2000.0,
      discountAmount: 100.0,
      tax: 20.0,
      totalAmount: 1920.0,
      paidAmount: 1500.0,
      due: 420.0,
      status: "due",
    },
    {
      date: "27 June 2024",
      name: "Varun Kumar",
      particulars: "Basic-1 month",
      transactionId: "GYM-0130-MEM",
      membershipAmount: 2000.0,
      discountAmount: 100.0,
      tax: 20.0,
      totalAmount: 1920.0,
      paidAmount: 1920.0,
      due: 0.0,
      status: "completed",
    },
    {
      date: "28 June 2024",
      name: "Hemanth",
      particulars: "Bronze-3 month",
      transactionId: "GYM-0129-MEM",
      membershipAmount: 3000.0,
      discountAmount: 100.0,
      tax: 20.0,
      totalAmount: 2920.0,
      paidAmount: 2920.0,
      due: 0.0,
      status: "in processing",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Payment Chart Container */}
      <div
        style={{
          width: "80%",
          margin: "20px auto",
          backgroundColor: "rgba(50, 50, 50, 0.5)", // Adjusted to match transaction table color
          borderRadius: "10px",
          padding: "20px",
          textAlign: "left",
        }}
      >
        <h1 style={{ color: "white" }}>Payment Chart</h1>
        <div
          style={{
            width: "100%",
            height: "300px",
            position: "relative",
            backgroundColor: "rgba(50, 50, 50, 0.4)", // Adjusted to match transaction table color
            borderRadius: "10px",
            opacity: 0.5,
          }}
        >
          <div className="legend">
            <div className="legend-box">
              <div className="month">
                <span
                  className="circle"
                  style={{ backgroundColor: "orange" }}
                />
                <span style={{ color: "white" }}>Month</span>
              </div>
              <div className="year">
                <span
                  className="circle"
                  style={{ backgroundColor: "yellow" }}
                />
                <span style={{ color: "white" }}>Year</span>
              </div>
            </div>
          </div>

          {/* Curved Line Chart */}
          <svg width="100%" height="100%">
            {/* X-axis */}
            <line
              x1="25%"
              y1="80%"
              x2="90%"
              y2="80%"
              stroke="white"
              strokeWidth="1"
            />
            <text x="25%" y="90%" fill="white" style={{ fontSize: "12px" }}>
              jan
            </text>
            <text x="40%" y="90%" fill="white" style={{ fontSize: "12px" }}>
              feb
            </text>
            <text x="55%" y="90%" fill="white" style={{ fontSize: "12px" }}>
              mar
            </text>
            <text x="70%" y="90%" fill="white" style={{ fontSize: "12px" }}>
              apr
            </text>
            <text x="85%" y="90%" fill="white" style={{ fontSize: "12px" }}>
              may
            </text>

            {/* Y-axis */}
            <line
              x1="25%"
              y1="80%"
              x2="25%"
              y2="20%"
              stroke="white"
              strokeWidth="1"
            />
            <text x="20%" y="80%" fill="white" style={{ fontSize: "12px" }}>
              0
            </text>
            <text x="20%" y="65%" fill="white" style={{ fontSize: "12px" }}>
              25
            </text>
            <text x="20%" y="50%" fill="white" style={{ fontSize: "12px" }}>
              50
            </text>
            <text x="20%" y="35%" fill="white" style={{ fontSize: "12px" }}>
              75
            </text>
            <text x="20%" y="20%" fill="white" style={{ fontSize: "12px" }}>
              100
            </text>
          </svg>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="transaction-table">
        <div className="header">
          <div>No. of Transactions</div>
          <div>
            <select
              style={{
                color: "white",
                backgroundColor: "orange",
                borderRadius: "10px",
                fontSize: "1.2em",
                padding: "8px",
              }}
            >
              <option disabled selected>
                No. of transactions
              </option>
              <option>10</option>
              <option>20</option>
              <option>30</option>
            </select>
          </div>
          <div>
            <select
              style={{
                opacity: 5,
                color: "white",
                backgroundColor: "grey",
                borderRadius: "10px",
                fontSize: "1.2em",
                padding: "8px",
              }}
            >
              <option disabled selected>
                From Date
              </option>
            </select>
          </div>
          <div>
            <select
              style={{
                opacity: 5,
                color: "white",
                backgroundColor: "grey",
                borderRadius: "10px",
                fontSize: "1.2em",
                padding: "8px",
              }}
            >
              <option disabled selected>
                To Date
              </option>
              {/* You can add options dynamically if needed */}
            </select>
          </div>
          <div>
            <button
              className="download-button"
              style={{
                background: "linear-gradient(to right, #E96F35, #FFC000)",
                borderRadius: "30px",
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
              }}
            >
              Download <FaDownload style={{ marginRight: "8px" }} />
            </button>
          </div>
          <div>
            <button
              className="print-button"
              style={{
                background: "linear-gradient(to right, #FFC000, black)",
                borderRadius: "30px",
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
              }}
            >
              Print Statement <FaPrint style={{ marginRight: "8px" }} />
            </button>
          </div>
        </div>
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name Of Payee</th>
              <th>Particulars</th>
              <th>Transaction ID</th>
              <th>Membership Amount (Rs)</th>
              <th>Discount Amount (Rs)</th>
              <th>Tax (Rs)</th>
              <th>Total Amount (Rs)</th>
              <th>Paid Amount (Rs)</th>
              <th>Due</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.transactionId}>
                <td>{transaction.date}</td>
                <td>{transaction.name}</td>
                <td>{transaction.particulars}</td>
                <td>{transaction.transactionId}</td>
                <td>{transaction.membershipAmount}</td>
                <td>{transaction.discountAmount}</td>
                <td>{transaction.tax}</td>
                <td>{transaction.totalAmount}</td>
                <td>{transaction.paidAmount}</td>
                <td>{transaction.due}</td>
                <td>{transaction.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentReport;
