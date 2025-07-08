import React from "react";
import { Card } from "antd";

const Payment = ({ item, onClick }) => (
  <div className="payment-container">
    <Card
      style={{
        width: 380,
        borderRadius: 15,
      }}
      onClick={onClick} // Trigger modal on card click
    >
      <div className="payment-content-block">
        <div className="payment-user-data-block">
          <div>Date: {item.date}</div>
          <div>User: {item.user}</div>
          <div>Mode: {item.mode}</div>
        </div>
        <div className="payment-amount-block">
          <div>Amount</div>
          <div>₹ {item.amount}</div>
        </div>
      </div>
    </Card>
  </div>
);

export default Payment;
