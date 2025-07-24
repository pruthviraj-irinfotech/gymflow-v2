import React, { useState } from "react";
import { Card, Button } from "antd";
import { BellOutlined } from "@ant-design/icons";
import Modal1 from "./Modal1";
import Modal2 from "./Modal2";
import './PendingRenewal.css';

const PendingRenewal = ({ item }) => {
  const [visibleModal, setVisibleModal] = useState(null); // Track which modal is visible

  const handleShowModal1 = () => {
    setVisibleModal("modal1");
  };

  const handleShowModal2 = () => {
    setVisibleModal("modal2");
  };

  const handleClose = () => {
    setVisibleModal(null); // Close all modals
  };

  return (
    <div className="pending-renewal-container">
      <Card
        style={{
          width: 380,
          borderRadius: 20,
        }}
      >
        <div className="pending-block">
          <div className="card-pending pending-info">
            <div>Name: {item.name}</div>
            <div>Plan: {item.plan}</div>
            <div>Price: {item.price}</div>
          </div>
          <div className="card-pending pending-action">
            <div className="notify-block">
              <BellOutlined style={{ marginRight: 10 }} />
              <div className="notifyBtn" onClick={handleShowModal2}>
                Notify
              </div>
            </div>
            <Button
              className="btn-renew"
              type="primary"
              style={{ backgroundColor: "#2E5077", borderColor: "#2E5077",color: "white" }}
              onClick={handleShowModal1}
            >
              Renew
            </Button>
          </div>
        </div>
      </Card>

      {/* Conditionally render Modal1 */}
      {visibleModal === "modal1" && (
        <Modal1 visible={true} onClose={handleClose} />
      )}

      {/* Conditionally render Modal2 */}
      {visibleModal === "modal2" && (
        <Modal2 visible={true} onClose={handleClose} content={item} />
      )}
    </div>
  );
};

export default PendingRenewal;
