import React, { useState } from "react";
import { Layout, Menu, Popover, theme } from "antd";
import "../styles/theme.css";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const { Content, Sider } = Layout;

const SideMenu = ({ config, items }) => {
  // Move hooks to the top
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  // Prevent rendering if config is undefined
  if (!config) {
    console.error("Config is undefined");
    return null; // Prevent rendering if config is undefined
  }

  console.log("Received ConfigData in SideMenu", config); // Debugging the received config
  console.log("Received Menu Items:", items); // Debugging the received menu items

  const handleConfigurationClick = () => {
    navigate("/configuration");
  };

  const handleMyAccountClick = () => {
    navigate("/my-account");
  };

  const handleMasterDataClick = () => {
    navigate("/master-data");
  };

  const PopoverContent = () => (
    <div className="popover-content logo-pop-content">
      <div className="popover-item" onClick={handleMyAccountClick}>
        My Account
      </div>
      <hr className="margin" />
      <div className="popover-item" onClick={handleConfigurationClick}>
        Configuration
      </div>
      <hr className="margin" />
      <div className="popover-item" onClick={handleMasterDataClick}>
        Master Data
      </div>
    </div>
  );

  const {
    token: { borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout
      className="main-layout"
      style={{
        // minHeight: "100vh",
      }}
    >
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="logo-title">
          <h1 style={{ marginTop: "0px", marginLeft: "9px", fontSize: "26px" }}>
            Gayaan Fitness Park
          </h1>
          <Popover
            className="logo-pop-over"
            placement="bottomLeft"
            title={""}
            content={<PopoverContent />}
          >
            <img className="logo-gym" src="assets/logo-gym.jpg" alt="logo" />
          </Popover>
        </div>

        {/* Menu rendered with items passed as prop */}
        <Menu
          theme="dark"
          defaultSelectedKeys={["1"]}
          mode="inline"
          items={items} // Render items passed as prop
        />
      </Sider>
      <Layout className="bimg" id="bimg">
        <Content
          style={{
            margin: "0 16px",
            overflow:'auto'
          }}
        >
          <div
            style={{
              padding: 24,
              paddingRight: 0,
              minHeight: 360,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default SideMenu;
