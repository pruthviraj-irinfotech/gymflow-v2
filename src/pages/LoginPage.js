import React, { useState } from "react";
import { Col, Row, Button, Form, Input, message, Radio, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID";

function LoginPage() {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState("password"); // "password" or "otp"
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState("phone"); // "phone" or "verify"
  const [forgotOtpSent, setForgotOtpSent] = useState(false);
  const [forgotOtpInput, setForgotOtpInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const otpLength = 6; // Configure the length of the OTP here

  const onGoogleLoginSuccess = (response) => {
    console.log("Google Login Success:", response);
    navigate("/dashboard");
  };

  const onGoogleLoginError = () => {
    console.log("Google Login Failed");
    message.error("Google login failed. Please try again.");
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

  // Function to validate password (you can implement your own logic)
  const fnValidatePassword = (password) => {
    // Replace this with your actual password validation logic
    const storedPassword = localStorage.getItem("userPassword") || "123456"; // Default password for demo
    if (password === storedPassword) {
      message.success("Password validated successfully!");
      return true;
    } else {
      message.error("Invalid password. Please try again.");
      return false;
    }
  };

  // Handle forgot password OTP generation
  const fnSendForgotPasswordOtp = () => {
    const otp = Array.from({ length: otpLength }, () =>
      Math.floor(Math.random() * 10)
    ).join("");
    localStorage.setItem("forgotPasswordOtp", otp);
    setForgotOtpSent(true);
    message.success("OTP sent to your mobile number!");
    console.log("Forgot Password OTP:", otp); // For testing purposes
  };

  // Handle forgot password OTP validation
  const fnValidateForgotPasswordOtp = () => {
    const generatedOtp = localStorage.getItem("forgotPasswordOtp");
    if (forgotOtpInput === generatedOtp) {
      message.success("OTP validated successfully!");
      setForgotPasswordStep("reset");
      return true;
    } else {
      message.error("Invalid OTP. Please try again.");
      return false;
    }
  };

  // Handle password reset
  const fnResetPassword = () => {
    if (newPassword !== confirmPassword) {
      message.error("Passwords do not match!");
      return;
    }
    if (newPassword.length < 6) {
      message.error("Password must be at least 6 characters long!");
      return;
    }
    
    // Store new password (replace with your actual API call)
    localStorage.setItem("userPassword", newPassword);
    message.success("Password reset successfully!");
    setForgotPasswordModal(false);
    setForgotPasswordStep("phone");
    setForgotOtpSent(false);
    setForgotOtpInput("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const onFinish = (values) => {
    if (loginMethod === "otp") {
      if (fnValidateOtp()) {
        console.log("Success:", values);
        navigate("/dashboard");
      }
    } else if (loginMethod === "password") {
      if (fnValidatePassword(values.password)) {
        console.log("Success:", values);
        navigate("/dashboard");
      }
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const handleLoginMethodChange = (e) => {
    setLoginMethod(e.target.value);
    setOtpSent(false);
    setOtpInput("");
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
            
            {/* Login Method Selection */}
            <div style={{ marginBottom: "20px", textAlign: "center" }}>
              <Radio.Group 
                value={loginMethod} 
                onChange={handleLoginMethodChange}
                style={{ color: "white" }}
              >
                <Radio value="password" style={{ color: "white" }}>Login with Password</Radio>
                <Radio value="otp" style={{ color: "white" }}>Login with OTP</Radio>
              </Radio.Group>
            </div>

            <Form
              className="login-form"
              name="basic"
              labelCol={{ span: 9 }}
              wrapperCol={{ span: 6 }}
              initialValues={{ remember: true }}
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
            >
              {loginMethod === "password" && (
                <>
                <Form.Item
                  label="Enter Email"
                  name="username"
                  rules={[
                    {
                      required: true,
                      message: "Please input your Email!",
                    },
                  ]}
                >
                  <Input style={{ width: "120%" }}/>
                </Form.Item>
                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    {
                      required: true,
                      message: "Please input your password!",
                    },
                  ]}
                >
                  <Input.Password style={{ width: "120%" }}/>
                </Form.Item>
                </>
              )}

              {loginMethod === "otp" && (
                <>
                  <Form.Item
                    label="Enter Email"
                    name="username"
                    rules={[
                      {
                        required: true,
                        message: "Please input your Email!",
                      },
                    ]}
                  >
                    <Input style={{ width: "120%" }}/>
                  </Form.Item>
                  <Form.Item>
                    <Button
                      className="sendOtp-btn"
                      onClick={fnGenerateOtp}
                      style={{marginLeft:"200%"}}
                    >
                      Send OTP
                    </Button>
                  </Form.Item>

                  <Form.Item
                    label="OTP"
                    name="otp"
                    rules={[{ required: true, message: "Please input the OTP!" }]}
                  >
                    <Input
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      style={{ width: "120%" }}
                    />
                  </Form.Item>
                </>
              )}

              {loginMethod === "password" && (
                <Form.Item wrapperCol={{ offset: 8, span: 13 }}>
                  <Button
                    type="link"
                    onClick={() => setForgotPasswordModal(true)}
                    style={{ color: "white", padding: 0 }}
                  >
                    Forgot Password?
                  </Button>
                </Form.Item>
              )}

              <div className="google-login">
                <div>
                  <Form.Item wrapperCol={{ offset: 4, span: 16 }}>
                    <Button
                      htmlType="submit"
                      className="login-submit"
                      style={{
                        alignItems: "center",
                        padding: "15px",
                        fontSize: "16px",
                        borderColor: "transparent",
                        width: "50%",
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
                            style={{
                              padding: "15px 40px",
                              fontSize: "16px",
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

      {/* Forgot Password Modal */}
      <Modal
        title="Reset Password"
        open={forgotPasswordModal}
        onCancel={() => {
          setForgotPasswordModal(false);
          setForgotPasswordStep("phone");
          setForgotOtpSent(false);
          setForgotOtpInput("");
          setNewPassword("");
          setConfirmPassword("");
        }}
        footer={null}
        width={400}
      >
        {forgotPasswordStep === "phone" && (
          <Form layout="vertical">
            <Form.Item label="Mobile Number">
              <Input placeholder="Enter your mobile number" style={{border:"black 1px solid"}} />
            </Form.Item>
            <Form.Item>
              <Button 
                type="primary" 
                onClick={fnSendForgotPasswordOtp}
                disabled={forgotOtpSent}
                style={{ width: "100%",backgroundColor:"#A1E3F9", color:"black" }}
              >
                {forgotOtpSent ? "OTP Sent" : "Send OTP"}
              </Button>
            </Form.Item>
            {forgotOtpSent && (
              <>
                <Form.Item label="Enter OTP">
                  <Input
                    value={forgotOtpInput}
                    onChange={(e) => setForgotOtpInput(e.target.value)}
                    placeholder="Enter 6-digit OTP"
                    style={{border:"black 1px solid"}}
                  />
                </Form.Item>
                <Form.Item>
                  <Button
                    type="primary"
                    onClick={fnValidateForgotPasswordOtp}
                    style={{ width: "100%",backgroundColor:"#A1E3F9", color:"black" }}
                  >
                    Verify OTP
                  </Button>
                </Form.Item>
              </>
            )}
          </Form>
        )}

        {forgotPasswordStep === "reset" && (
          <Form layout="vertical">
            <Form.Item label="New Password">
              <Input.Password
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                style={{border:"black 1px solid"}}
              />
            </Form.Item>
            <Form.Item label="Confirm Password">
              <Input.Password
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                style={{border:"black 1px solid"}}
              />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                onClick={fnResetPassword}
                style={{ width: "100%",backgroundColor:"#A1E3F9", color:"black" }}
              >
                Reset Password
              </Button>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  );
}

export default LoginPage;