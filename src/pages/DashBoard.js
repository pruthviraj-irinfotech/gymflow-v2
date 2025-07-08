import React, { useState } from "react";
import { Col, Row } from "antd";
import Report from "../pages/Report.js";
import "../styles/theme.css";
import PendingRenewal from "../components/PendingRenewal.js";
import Payment from "../components/Payment.js";
import Modal1 from "../components/Modal1"; // Import Modal1
import Modal2 from "../components/Modal2"; // Import Modal2

function DashBoard() {
  // State to manage modal visibility for Pending Renewal and Recent Payments
  const [isRenewModalVisible, setIsRenewModalVisible] = useState(false);
  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);

  // Example modal content state
  const [modalContent, setModalContent] = useState(null);

  // Define the percentages for June and May
  const junePercentage = 80; // Example value for June
  const mayPercentage = 70; // Example value for May

  const pendinRenewalData = [
    { name: "John Doe", plan: "Basic Plan", price: "$100" },
    { name: "Jane Doe", plan: "Premium Plan", price: "$200" },
    { name: "Sam Smith", plan: "Pro Plan", price: "$300" },
    { name: "Emma Brown", plan: "Standard Plan", price: "$150" },
    { name: "Oliver Green", plan: "Gold Plan", price: "$250" },
    { name: "Sophia Johnson", plan: "Silver Plan", price: "$120" },
  ];

  const paymentData = [
    { date: "2024-12-01", user: "John Doe", mode: "Cash", amount: "$100" },
    { date: "2024-12-05", user: "Jane Doe", mode: "Card", amount: "$200" },
    { date: "2024-12-07", user: "Sam Smith", mode: "UPI", amount: "$300" },
    { date: "2024-12-08", user: "Mike Ross", mode: "Card", amount: "$150" },
    { date: "2024-12-09", user: "Rachel Green", mode: "UPI", amount: "$250" },
  ];

  // Function to show Renewal Modal
  const showRenewModal = (item) => {
    setModalContent(item);
    setIsRenewModalVisible(true);
  };

  // Function to hide Renewal Modal
  const hideRenewModal = () => {
    setIsRenewModalVisible(false);
  };

  // Function to show Payment Modal
  const showPaymentModal = (item) => {
    setModalContent(item);
    setIsPaymentModalVisible(true);
  };

  // Function to hide Payment Modal
  const hidePaymentModal = () => {
    setIsPaymentModalVisible(false);
  };

  return (
    <div className="dashboard-container">
      <Row gutter={1}>
        <Col className="gutter-row" span={24}>
          <Row className="card-container" gutter={1}>
            <Col className="gutter-row" span={4}>
              <h3 className="card-header">Users</h3>
              <div className="cards card-header-block">
                <p className="card-header-content">15</p>
              </div>
            </Col>
            <Col className="gutter-row" span={4}>
              <h3 className="card-header">Due</h3>
              <div className="cards card-header-content-block">
                <p className="card-header-content">12</p>
              </div>
            </Col>
            <Col className="gutter-row" span={4}>
              <h3 className="card-header">Staff</h3>
              <div className="cards card-header-block">
                <p className="card-header-content">10</p>
              </div>
            </Col>
            <Col className="gutter-row" span={10}>
              <h3 className="card-header tips">Tips</h3>
              <div className="cards card-header-block tips">
                <p className="card-header-content">
                  "Focus on consistency. Aim to complete at least 12 workouts in the first 30 days"
                </p>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row gutter={1} className="dashboard-row">
        <Col className="pending-gutter-row" span={8}>
          <label className="block-heading">Pending Renewal</label>
          <div className="scrollable-container">
            {pendinRenewalData.map((item, index) => (
              <PendingRenewal key={index} item={item} onClick={() => showRenewModal(item)} />
            ))}
          </div>
        </Col>
        <Col className="report-gutter-row" span={7}>
          <label className="block-heading report">Report</label>
          <Report junePercentage={junePercentage} mayPercentage={mayPercentage} />
        </Col>
        <Col className="recent-gutter-row recent-payment-container" span={8}>
          <label className="block-heading">Recent Payments</label>
          <div className="scrollable-container">
            {paymentData.map((item, index) => (
              <Payment key={index} item={item} onClick={() => showPaymentModal(item)} />
            ))}
          </div>
        </Col>
      </Row>

      {/* Modals */}
      <Modal1 visible={isRenewModalVisible} onClose={hideRenewModal} content={modalContent} />
      <Modal2 visible={isPaymentModalVisible} onClose={hidePaymentModal} content={modalContent} />
    </div>
  );
}

export default DashBoard;
