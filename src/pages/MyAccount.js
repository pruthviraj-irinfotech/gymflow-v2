import { Row, Col } from "antd";
import React from "react";
import { Form, Input, Button, Upload, Layout } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { Content } = Layout;

function MyAccount() {
  const handleFinish = (values) => {
    console.log("Form values:", values);
  };
  return (
    <div className="my-account-container">
      <Row gutter={1} className="configuration-row">
        <Col className="gutter-row" span={8}></Col>
        <Col className="gutter-row" span={8}>
          <h2 style={{color:"black"}}>My Account</h2>
          <Content
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Form
              onFinish={handleFinish}
              layout="vertical"
              style={{
                width: 400,
                padding: 20,
                // backgroundColor: "#8c5337",
                borderRadius: 8,
              }}
            >
              <Form.Item
                label="Gym Name :"
                name="gymName"
                initialValue="Gaayan Fitness"
              >
                <Input style={{color:"black",border:"1px solid black"}}/>
              </Form.Item>
              <Form.Item
                label="Mobile Number :"
                name="mobileNumber"
                initialValue="9988776655"
              >
                <Input style={{color:"black",border:"1px solid black"}}/>
              </Form.Item>
              <Form.Item label="Logo :" name="logo">
                <Upload name="logo" listType="picture" maxCount={1}>
                  <Button icon={<UploadOutlined />} style={{
                    backgroundColor: "#2E5077",
                    color: "white",
                    borderColor: "#2E5077",
                  }}>Choose image</Button>
                </Upload>
              </Form.Item>
              <Form.Item>
                {/* <Button type="primary" htmlType="submit" block>
                  Update Password
                </Button> */}
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  style={{
                    backgroundColor: "#2E5077",
                    color: "white",
                    borderColor: "#2E5077",
                  }}
                >
                  Update Password
                </Button>
              </Form.Item>
            </Form>
          </Content>
        </Col>
        <Col className="gutter-row" span={8}></Col>
      </Row>
    </div>
  );
}

export default MyAccount;
