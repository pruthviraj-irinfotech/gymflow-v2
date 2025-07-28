import React, { useState } from "react";
import {message, Col, Row, Switch, Form, Card, Input, Select, InputNumber, Button, Space, Alert, Tooltip, } from "antd";
import { MailOutlined, InfoCircleOutlined, SaveOutlined, SendOutlined, } from "@ant-design/icons";

const { TextArea } = Input;
const { Option } = Select;

const encryptionOptions = [
  { value: "starttls", label: "STARTTLS" },
  { value: "ssl_tls", label: "SSL/TLS" },
  { value: "none", label: "None" },
];

const notificationFrequencies = [
  { value: "immediate", label: "Immediate" },
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily Summary" },
];

const initialConfig = {
  enabled: false,
  smtpServer: "",
  smtpPort: 587,
  encryption: "starttls",
  senderEmail: "",
  senderName: "",
  authUser: "",
  authPassword: "",
  appPassword: "",
  subjectTemplate: "Your OTP Code",
  bodyTemplate: "Your OTP is: {{otp}}. Expires in {{validity}} min.",
  otpLength: 6,
  otpChars: "Numbers only",
  otpValidity: 5,
  recipientEmail: "",
  notificationFrequency: "immediate",
  language: "en",
};

export default function EmailConfiguration() {
  const [form] = Form.useForm();
  const [emailConfig, setEmailConfig] = useState(initialConfig);
  const [testEmail, setTestEmail] = useState("");
  const [sending, setSending] = useState(false);

  const handleConfigChange = (field, value) => {
    setEmailConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveConfig = () => {
    form
      .validateFields()
      .then((values) => {
        console.log("Email configuration saved:", values);
        message.success("Email configuration saved successfully!");
      })
      .catch((errorInfo) => {
        message.error("Please fix the errors in the form");
      });
  };

  const handleTestEmail = () => {
    const testValue = form.getFieldValue("testEmail");
    if (!testValue) {
      message.warning("Please enter a test email address.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      message.info(
        `Test email sent to ${testValue}! (Simulated test: hook up to backend in production.)`
      );
    }, 1000);
  };

  const handleResetConfig = () => {
    form.resetFields();
    setEmailConfig(initialConfig);
    message.info("Configuration reset to default values");
  };

  return (
    <div style={{ padding: "20px 0" }}>
      <div style={{ marginBottom: "20px" }}>
        <h3
          style={{
            margin: 0,
            color: "#262626",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <MailOutlined />
          Email OTP & Notification Configuration
        </h3>
        <p style={{ color: "#8c8c8c", margin: "4px 0 0 0" }}>
          Settings for sending OTPs and notifications via email (SMTP)
        </p>
      </div>

      <Card
        style={{ marginBottom: "16px" }}
        title={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>General Settings</span>
            <Switch
              checked={emailConfig.enabled}
              onChange={(checked) =>
                handleConfigChange("enabled", checked)
              }
              checkedChildren="Enabled"
              unCheckedChildren="Disabled"
              style={{
                backgroundColor: emailConfig.enabled ? "#2E5077" : "#ccc",
              }}
            />
          </div>
        }
      >
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                Sender Email Address{" "}
                <Tooltip title="The email address which will appear as 'from'">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <Input
                value={emailConfig.senderEmail}
                onChange={(e) => handleConfigChange("senderEmail", e.target.value)}
                placeholder="noreply@example.com"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                Sender Display Name{" "}
                <Tooltip title="A friendly name shown to recipients">
                  <InfoCircleOutlined />
                </Tooltip>
              </label>
              <Input
                value={emailConfig.senderName}
                onChange={(e) => handleConfigChange("senderName", e.target.value)}
                placeholder="e.g., My App Support"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
        </Row>
      </Card>

      <Card style={{ marginBottom: "16px" }} title="SMTP Server Settings">
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                SMTP Server Address{" "}
                <Tooltip title="Hostname or IP of your mail server">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <Input
                value={emailConfig.smtpServer}
                onChange={(e) => handleConfigChange("smtpServer", e.target.value)}
                placeholder="smtp.example.com"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                SMTP Port
              </label>
              <InputNumber
                value={emailConfig.smtpPort}
                onChange={(value) => handleConfigChange("smtpPort", value)}
                min={1}
                max={65535}
                style={{ width: "100%" }}
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                Encryption
              </label>
              <Select
                value={emailConfig.encryption}
                onChange={(value) => handleConfigChange("encryption", value)}
                style={{ width: "100%" }}
                disabled={!emailConfig.enabled}
              >
                {encryptionOptions.map((opt) => (
                  <Option key={opt.value} value={opt.value}>
                    {opt.label}
                  </Option>
                ))}
              </Select>
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                SMTP Username{" "}
                <Tooltip title="User/email authorized for sending">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <Input
                value={emailConfig.authUser}
                onChange={(e) => handleConfigChange("authUser", e.target.value)}
                placeholder="noreply@example.com"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                SMTP Password / App Password{" "}
                <Tooltip title="Use app password if 2FA is enabled">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <Input.Password
                value={emailConfig.appPassword}
                onChange={(e) => handleConfigChange("appPassword", e.target.value)}
                placeholder="••••••••"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
        </Row>
      </Card>

      <Card style={{ marginBottom: "16px" }} title="Email Content & OTP Settings">
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                Email Subject{" "}
                <Tooltip title="Subject line for OTP and notifications">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <Input
                value={emailConfig.subjectTemplate}
                onChange={(e) =>
                  handleConfigChange("subjectTemplate", e.target.value)
                }
                placeholder="e.g., Your OTP Code"
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col xs={24} md={24}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}
              >
                Email Body Template{" "}
                <Tooltip title="You can use placeholders: {{otp}}, {{validity}}">
                  <InfoCircleOutlined />
                </Tooltip>
                {emailConfig.enabled && (
                  <span style={{ color: "red" }}>*</span>
                )}
              </label>
              <TextArea
                rows={3}
                value={emailConfig.bodyTemplate}
                onChange={(e) =>
                  handleConfigChange("bodyTemplate", e.target.value)
                }
                placeholder="Your OTP is: {{otp}}. Expires in {{validity}} min."
                showCount
                maxLength={500}
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col xs={12} md={6}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                OTP Length
              </label>
              <InputNumber
                min={4}
                max={10}
                value={emailConfig.otpLength}
                onChange={(value) => handleConfigChange("otpLength", value)}
                style={{ width: "100%" }}
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                OTP Characters
              </label>
              <Select
                value={emailConfig.otpChars}
                onChange={(value) => handleConfigChange("otpChars", value)}
                disabled={!emailConfig.enabled}
                style={{ width: "100%" }}
              >
                <Option value="Numbers only">Numbers only</Option>
                <Option value="Alphanumeric">Alphanumeric</Option>
              </Select>
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                OTP Validity (minutes)
              </label>
              <InputNumber
                min={1}
                max={60}
                value={emailConfig.otpValidity}
                onChange={(value) => handleConfigChange("otpValidity", value)}
                style={{ width: "100%" }}
                disabled={!emailConfig.enabled}
              />
            </div>
          </Col>
        </Row>
      </Card>

      <Card style={{ marginBottom: "16px" }} title="Notification Settings">
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                Notification Frequency
              </label>
              <Select
                value={emailConfig.notificationFrequency}
                onChange={(value) => handleConfigChange("notificationFrequency", value)}
                disabled={!emailConfig.enabled}
                style={{ width: "100%" }}
              >
                {notificationFrequencies.map((opt) => (
                  <Option key={opt.value} value={opt.value}>
                    {opt.label}
                  </Option>
                ))}
              </Select>
            </div>
          </Col>
          <Col xs={24} md={8}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                Language
              </label>
              <Select
                value={emailConfig.language}
                onChange={(value) => handleConfigChange("language", value)}
                style={{ width: "100%" }}
                disabled={!emailConfig.enabled}
              >
                <Option value="en">English</Option>
                <Option value="es">Spanish</Option>
                <Option value="fr">French</Option>
                <Option value="de">German</Option>
                <Option value="hi">Hindi</Option>
                <Option value="ar">Arabic</Option>
              </Select>
            </div>
          </Col>
        </Row>
      </Card>
      <Card title="Testing & Validation">
        <Space direction="vertical" style={{ width: "100%" }}>
          <Alert
            message="Test Configuration"
            description="Before enabling email OTP/Notifications in production, send a test email to validate your configuration."
            type="warning"
            showIcon
          />
          <Row gutter={16}>
            <Col xs={24} md={16}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                  Test Email Address
                </label>
                <Input
                  name="testEmail"
                  value={testEmail}
                  placeholder="user@example.com"
                  disabled={!emailConfig.enabled}
                  onChange={(e) => setTestEmail(e.target.value)}
                />
                <small style={{ color: "#8c8c8c" }}>Enter recipient email address to receive test message.</small>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: 500 }}>
                  &nbsp;
                </label>
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  loading={sending}
                  onClick={handleTestEmail}
                  disabled={!emailConfig.enabled || !testEmail}
                  style={{
                    width: "100%",
                    backgroundColor: emailConfig.enabled ? "#2E5077" : undefined,
                    borderColor: emailConfig.enabled ? "#2E5077" : undefined,
                  }}
                >
                  Send Test Email
                </Button>
              </div>
            </Col>
          </Row>
        </Space>
      </Card>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <Space>
          <Button
            type="primary"
            size="large"
            icon={<SaveOutlined />}
            onClick={handleSaveConfig}
            disabled={!emailConfig.enabled}
            style={{
              backgroundColor: emailConfig.enabled ? "#2E5077" : undefined,
              borderColor: emailConfig.enabled ? "#2E5077" : undefined,
              minWidth: "120px",
            }}
          >
            Save Configuration
          </Button>
          <Button size="large" onClick={handleResetConfig}>
            Reset to Default
          </Button>
        </Space>
      </div>
    </div>
  );
}
