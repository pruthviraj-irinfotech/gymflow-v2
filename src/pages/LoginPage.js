import React, { useState } from "react";
import { Col, Row, Button, Form, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID";

function LoginPage() {
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const otpLength = 6; // Configure the length of the OTP here
  const onGoogleLoginSuccess = (response) => {
    console.log("Google Login Success:", response);
  };

  const onGoogleLoginError = () => {
    console.log("Google Login Failed");
  };
  // Function to generate random OTP
  const fnGenerateOtp = () => {
    const otp = Array.from({ length: otpLength }, () =>
      Math.floor(Math.random() * 10)
    ).join("");
    localStorage.setItem("otp", otp);
    setOtpSent(true);
    message.success("OTP sent successfully!");
    console.log("Generated OTP:", otp); // For testing purposes
  };

  // Function to validate OTP
  const fnValidateOtp = () => {
    const generatedOtp = localStorage.getItem("otp");
    if (otpInput === generatedOtp) {
      message.success("OTP validated successfully!");
      return true;
    } else {
      message.error("Invalid OTP. Please try again.");
      return false;
    }
  };

  const onFinish = (values) => {
    if (fnValidateOtp()) {
      console.log("Success:", values);
      navigate("/dashboard");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="login-container">
      <Row gutter={1} align="middle">
        <Col className="gutter-row" span={6}></Col>
        <Col className="gutter-row" span={12}>
          <div className="login-form-block">
            <img
              className="login-gym-logo"
              src="assets/logo-gym.jpg"
              alt="logo"
            />
            <h1
              style={{
                marginTop: "0px",
                marginLeft: "9px",
                fontSize: "26px",
                color: "white",
              }}
            >
              Gayaan Fitness Park
            </h1>
            <Form
              className="login-form"
              name="basic"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              // style={{ maxWidth: 600 }}
              initialValues={{ remember: true }}
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
            >
              <Form.Item
                label="Enter Mobile Number"
                name="username"
                rules={[
                  {
                    required: false,
                    message: "Please input your Mobile Number!",
                  },
                ]}
              >
                <Row gutter={8}>
                  <Col span={16}>
                    <Input />
                  </Col>
                  <Col span={8}>
                    <Button
                      className="sendOtp-btn"
                      // type="primary"
                      onClick={fnGenerateOtp}
                      // disabled={otpSent}
                    >
                      Send OTP
                    </Button>
                  </Col>
                </Row>
              </Form.Item>

              <Form.Item
                label="OTP"
                name="otp"
                rules={[{ required: false, message: "Please input the OTP!" }]}
              >
                <Input
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  style={{ float: "left", width: "250px" }}
                />
              </Form.Item>
              <div className="google-login">
                {/* <Form> */}
                <div>
                  <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                    <Button
                      // type="primary"
                      htmlType="submit"
                      className="login-submit"
                      style={{
                        alignItems: "center",
                        padding: "20px",
                        marginLeft: "185px",
                        borderColor: "transparent",
                      }}
                    >
                      LOGIN
                    </Button>
                  </Form.Item>
                </div>
                <div className="google-block">
                  <GoogleOAuthProvider clientId={CLIENT_ID}>
                    <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                      <GoogleLogin
                        onSuccess={onGoogleLoginSuccess}
                        onError={onGoogleLoginError}
                        useOneTap
                        render={(renderProps) => (
                          <Button
                            onClick={renderProps.onClick}
                            disabled={renderProps.disabled}
                            className="login-submit"
                            // style={{ marginaRight: "180px" }}
                            style={{
                              padding: "15px 40px", // Increase padding for a bigger button
                              fontSize: "16px", // Increase font size
                              // width: "auto", // Adjust width as needed
                              width: "100%",
                            }}
                          >
                            Sign in with Google
                          </Button>
                        )}
                      />
                    </Form.Item>
                  </GoogleOAuthProvider>
                </div>
              </div>
            </Form>
          </div>
        </Col>
        <Col className="gutter-row" span={6}></Col>
      </Row>
    </div>
  );
}

export default LoginPage;
