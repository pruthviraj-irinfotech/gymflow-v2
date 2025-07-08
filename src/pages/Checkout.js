import "../styles/theme.css";
import React from "react";
import { Button } from "antd";
import { Link } from "react-router-dom";
import { addUser } from "../services/UserService";
import { toast } from "react-toastify";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Col, Row } from "antd";

const CheckOut = () => {
  const printPDF = async () => {
    const doc = new jsPDF();
    // Add a title
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text("Payment Report", 14, 22);
    const table = document.querySelector("#pdfContent table");

    autoTable(doc, {
      html: table,
      startY: 30,
      headStyles: {},
    });
    // Create file name with the current date
    const dateStr = new Date().toLocaleDateString().replace(/\//g, "-"); // Format date as YYYY-MM-DD
    doc.save(`PaymentReceipt_${dateStr}.pdf`);
  };

  const printCustomPDF = () => {
    const doc = new jsPDF({
      unit: "pt",
      format: [288, 432],
    });

    const yOffset = 25;

    doc.setFont("courier");
    doc.setFontSize(12);

    // Add top stars and title
    doc.text("** Gayaan Gym **", 60, 20 + yOffset, { align: "center" });
    doc.text(
      "**************************************************",
      105,
      35 + yOffset,
      {
        align: "center",
      }
    );

    // Add the address and contact details
    doc.text("Panchayath Building, Dharmasthala - 574216", 144, 50 + yOffset, {
      align: "center",
    });
    doc.text("Mobile: 123-456-7890", 144, 65 + yOffset, { align: "center" });
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 144, 80 + yOffset, {
      align: "center",
    });
    doc.text(`Time: ${new Date().toLocaleTimeString()}`, 144, 95 + yOffset, {
      align: "center",
    });
    doc.text(
      "**************************************************",
      105,
      110 + yOffset,
      {
        align: "center",
      }
    );

    // Add member details
    doc.text("** Member Details **", 70, 125 + yOffset, { align: "center" });
    doc.text(
      "**************************************************",
      105,
      140 + yOffset,
      {
        align: "center",
      }
    );
    doc.text("Name: test member", 30, 160 + yOffset);
    doc.text("Plan: Basic Membership", 30, 175 + yOffset);
    doc.text("Amount: 700/-", 30, 190 + yOffset);
    doc.text("Due Amount: 0/-", 30, 205 + yOffset);
    doc.text("Start Date: 03/01/2024", 30, 220 + yOffset);
    doc.text("End Date: 03/31/2024", 30, 235 + yOffset);
    doc.text("Status: Fully Paid", 30, 250 + yOffset);
    doc.text(
      "**************************************************",
      105,
      270 + yOffset,
      {
        align: "center",
      }
    );

    // Add footer
    doc.text("*** Thank You ***", 60, 290 + yOffset, { align: "center" });
    doc.text(
      "**************************************************",
      105,
      305 + yOffset,
      {
        align: "center",
      }
    );
    doc.text("Copyright © 2024 All rights reserved.", 135, 320 + yOffset, {
      align: "center",
    });
    doc.text("Powered By IR-INFOTECH.", 85, 335 + yOffset, { align: "center" });
    doc.text("Contact: 9988776655", 70, 350 + yOffset, { align: "center" });
    doc.text(
      "***************************************************",
      105,
      365 + yOffset,
      {
        align: "center",
      }
    );

    doc.save("Receipt.pdf");
  };

  const handlePayAndAddUser = async (e) => {
    e.preventDefault();
    console.log("calling backend pay & add user api...");
    printCustomPDF();
    try {
      const userData = {};
      await addUser(userData);
      toast.success("User added successfully!");
    } catch (err) {
      toast.error("Failed to add user");
    } finally {
    }
  };

  return (
    <div className="checkout-container">
      <Row gutter={1}></Row>
      <Col className="pending-gutter-row" span={4}></Col>
      <Col className="pending-gutter-row" span={4}></Col>
      <Col className="pending-gutter-row" span={16}>
        <Button type="primary" className="usrerInfo">
          CHECKOUT
        </Button>
        <br></br>
        <table>
          <tbody>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Name:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Membership selected:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Membership Duration:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Total Bill:</label>
              </td>
              <td>
                <span></span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Total Bill in Wordings:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Bill Date:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Transaction Number:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Payment Mode:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Payment Status:</label>
              </td>
              <td>
                <span> </span>
              </td>
            </tr>

            <br></br>
          </tbody>
        </table>
        <Button type="primary">
          <Link to="/add-user-next-page">PREVIOUS</Link>
        </Button>
        &nbsp;
        <Button type="primary" danger>
          CANCEL
        </Button>
        &nbsp;
        <Button
          type="primary"
          className="green-btn"
          onClick={handlePayAndAddUser}
        >
          Confirm
        </Button>
      </Col>
    </div>
  );
};

export default CheckOut;
