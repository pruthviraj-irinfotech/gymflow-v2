import React, { useState, useEffect } from "react";
import { message, Col, Row, Switch, Form, Card, Tabs } from "antd";
import { UserOutlined, SettingOutlined, MailOutlined, MenuOutlined, MobileOutlined } from "@ant-design/icons";
import "../styles/theme.css";
import MenuSorting from "./MenuSorting";
import EmailTemplate from "../components/EmailTemplate";
import SMSConfiguration from "../components/SentOTP";
import EmailConfiguration from "../components/EmailConfiguration";

const { TabPane } = Tabs;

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
  config = {},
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
      checked={config[name] || false}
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
    <div style={{ padding: '24px', backgroundColor: '#F6F4F0', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: 'black' }}>System Configuration</h1>
        <p style={{ color: '#666', marginTop: '8px' }}>
          Manage system settings, email templates, and menu configurations
        </p>
      </div>

      <Card style={{ backgroundColor: 'white' }}>
        <Tabs 
          defaultActiveKey="1" 
          type="card" 
          size="large"
          tabBarStyle={{ 
            backgroundColor: '#f8f9fa',
            borderRadius: '8px 8px 0 0',
            marginBottom: '0'
          }}
        >
          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px'}}>
                <SettingOutlined />
                System Settings
              </span>
            } 
            key="1"
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ margin: 0, color: '#262626' }}>System Configuration</h3>
                <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
                  Enable or disable system features and modules
                </p>
              </div>
              
              <div style={{ 
                backgroundColor: '#fafafa', 
                padding: '24px', 
                borderRadius: '8px',
                border: '1px solid #f0f0f0'
              }}>
                <div style={{
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
                  gap: "16px"
                }}>
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Dashboard</span>
                    {renderSwitch("dashboard")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Add User</span>
                    {renderSwitch("addUser")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Members</span>
                    {renderSwitch("members")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Membership</span>
                    {renderSwitch("membership")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Employees</span>
                    {renderSwitch("employees")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Payments</span>
                    {renderSwitch("payments")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Payment Report</span>
                    {renderSwitch("paymentReport1")}
                  </div>
                  
                  <div 
                    style={{ 
                      marginBottom: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      border: '1px solid #e8e8e8'
                    }}
                  >
                    <span style={{ fontWeight: '500', color: '#262626' }}>Attendance</span>
                    {renderSwitch("attendance")}
                  </div>
                </div>
              </div>
            </div>
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px'}}>
                <MailOutlined />
                Email Templates
              </span>
            } 
            key="2"
          >
            <EmailTemplate />
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px'}}>
                <MobileOutlined />
                SMS Configuration
              </span>
            } 
            key="4"
          >
            <SMSConfiguration />
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px'}}>
                <MailOutlined />
                Email Configuration
              </span>
            } 
            key="5"
          >
            <EmailConfiguration />
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px'}}>
                <MenuOutlined />
                Menu Sorting
              </span>
            } 
            key="3"
          >
            <MenuSorting 
              menuItems={menuItems || []} 
              updateMenuItemsOrder={updateMenuItemsOrder}
            />
          </TabPane>

        </Tabs>
      </Card>
    </div>
  );
};

export default Configuration;