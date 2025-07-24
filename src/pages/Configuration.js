import React, { useState, useEffect } from "react";
import { message, Col, Row, Switch, Form } from "antd";
import { UserOutlined } from "@ant-design/icons";
import "../styles/theme.css";
import MenuSorting from "./MenuSorting1";
import EmailTemplate from "../components/EmailTemplate";

const initialData = [
  {
    key: "1",
    name: "John Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
  },
  {
    key: "2",
    name: "Jim Green",
    age: 42,
    address: "London No. 1 Lake Park",
  },
  {
    key: "3",
    name: "Joe Black",
    age: 32,
    address: "Sidney No. 1 Lake Park",
  },
];

const Configuration = ({
  config,
  setConfig,
  menuItems,
  updateMenuItemsOrder,
}) => {
  useEffect(() => {
    console.log("Config state updated: ", config);
  }, [config]);

  const handleToggle = (name, checked) => {
    setConfig((prevConfig) => {
      const newConfig = { ...prevConfig, [name]: checked };
      // Handle the toggling logic for different switches here
      return newConfig;
    });
  };

  const handleMenuClick = (e) => {
    message.info("Click on menu item.");
    console.log("click", e);
  };

  const items = [
    {
      label: "1st menu item",
      key: "1",
      icon: <UserOutlined />,
    },
  ];

  const menuProps = {
    items,
    onClick: handleMenuClick,
  };

  const renderSwitch = (name, disabled = false) => (
    <Switch
      checked={config[name]}
      onChange={(checked) => handleToggle(name, checked)}
      disabled={disabled}
      checkedChildren=""
      unCheckedChildren=""
      style={{
        margin: "0 5px",
        backgroundColor: config[name] ? "#2E5077" : "#F6F4F0",
        borderColor: config[name] ? "#2E5077" : "#F6F4F0",
        color: config[name] ? "#fff" : "#000",
      }}
    />
  );

  return (
    <div className="configuration-container">
      <Row gutter={1} className="configuration-row">
        <Col className="gutter-row" span={0}></Col>
        <Col className="gutter-row" span={24}>
          <div
            className="config-block"
            style={{
              backgroundColor: "white",
              padding: "20px",
              color: "black",
              borderRadius:"48px"
            }}
          >
            <h1>System Configuration</h1>
            <Form layout="horizontal" style={{display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "20px"}}>
              {/* Render all the Form.Item blocks here */}
              <Form.Item label="Dashboard">
                {renderSwitch("dashboard")}
              </Form.Item>
              <Form.Item label="Adduser">
                {renderSwitch("addUser")}
              </Form.Item>
              <Form.Item label="Members">
                {renderSwitch("members")}
              </Form.Item>
              <Form.Item label="Membership">
                {renderSwitch("membership")}
              </Form.Item>
              <Form.Item label="Employees">
                {renderSwitch("employees")}
              </Form.Item>
              <Form.Item label="Payments">
                {renderSwitch("payments")}
              </Form.Item>
              <Form.Item label="Payment Report">
                {renderSwitch("paymentReport1")}
              </Form.Item>
              <Form.Item label="Attendance">
                {renderSwitch("attendance")}
              </Form.Item>
              {/* More Form Items */}
            </Form>
          </div>
        </Col>
        <Col className="gutter-row" span={24}>
          <div
            className="config-block"
            style={{
              backgroundColor: "white",
              padding: "20px",
              color: "black",
              borderRadius:"48px"
            }}
          >
            <h1>Email Template</h1>
            <EmailTemplate/>
          </div>
        </Col>
        {/* <Col className="gutter-row" span={6}>
          <div className="menu-sorting-container">
            <h1>Menu Sorting: </h1>
            <div className="menu-sorting-block">
              Ensure menuItems is never undefined
              <MenuSorting
                menuItems={menuItems || []}
                updateMenuItemsOrder={updateMenuItemsOrder}
              />
            </div>
          </div>
        </Col> */}
      </Row>
    </div>
  );
};

export default Configuration;
