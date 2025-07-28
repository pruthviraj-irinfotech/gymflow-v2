import React, { useState } from "react";
import { message, Col, Row, Switch, Form, Card, Input, Select, InputNumber, Button, Space, Alert, Tooltip } from "antd";
import { MobileOutlined, InfoCircleOutlined, SaveOutlined, SendOutlined } from "@ant-design/icons";

const { TextArea } = Input;
const { Option } = Select;

// SMS Providers configuration
const smsProviders = [
  { value: 'twilio', label: 'Twilio' },
  { value: 'msg91', label: 'MSG91' },
  { value: 'nexmo', label: 'Nexmo/Vonage' },
  { value: 'plivo', label: 'Plivo' },
  { value: 'aws_sns', label: 'AWS SNS' },
  { value: 'custom', label: 'Custom Provider' }
];

const SMSConfiguration = () => {
  const [form] = Form.useForm();
  const [smsConfig, setSmsConfig] = useState({
    enabled: false,
    provider: 'twilio',
    apiKey: '',
    apiSecret: '',
    senderId: '',
    apiEndpoint: '',
    otpLength: 6,
    validityDuration: 5,
    retryLimit: 3,
    rateLimit: 3,
    rateLimitWindow: 60,
    messageTemplate: 'Your verification code is #{{otp}} @{{domain}}.com',
    language: 'en',
    autoRead: true,
    hashingEnabled: true
  });

  const handleSMSConfigChange = (field, value) => {
    setSmsConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveConfig = () => {
    form.validateFields().then(values => {
      console.log('SMS Configuration saved:', values);
      message.success('SMS OTP configuration saved successfully!');
    }).catch(errorInfo => {
      console.log('Validation failed:', errorInfo);
      message.error('Please fix the errors in the form');
    });
  };

  const handleTestSMS = () => {
    const testPhone = form.getFieldValue('testPhoneNumber');
    if (!testPhone) {
      message.warning('Please enter a test phone number first');
      return;
    }
    message.info('Test SMS sent! (This would trigger a test SMS in production)');
  };

  const handleResetConfig = () => {
    form.resetFields();
    setSmsConfig({
      enabled: false,
      provider: 'twilio',
      apiKey: '',
      apiSecret: '',
      senderId: '',
      apiEndpoint: '',
      otpLength: 6,
      validityDuration: 5,
      retryLimit: 3,
      rateLimit: 3,
      rateLimitWindow: 60,
      messageTemplate: 'Your verification code is #{{otp}} @{{domain}}.com',
      language: 'en',
      autoRead: true,
      hashingEnabled: true
    });
    message.info('Configuration reset to default values');
  };

  return (
    <div style={{ padding: '20px 0' }}>
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#262626', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MobileOutlined />
          SMS OTP Configuration
        </h3>
        <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
          Configure SMS-based One-Time Password authentication system
        </p>
      </div>

      <div>
        <Card 
          style={{ marginBottom: '16px' }}
          title={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>General Settings</span>
              <Switch
                checked={smsConfig.enabled}
                onChange={(checked) => handleSMSConfigChange('enabled', checked)}
                checkedChildren="Enabled"
                unCheckedChildren="Disabled"
                style={{
                  backgroundColor: smsConfig.enabled ? "#2E5077" : "#ccc",
                }}
              />
            </div>
          }
        >
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  SMS Provider {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <Select 
                  value={smsConfig.provider}
                  onChange={(value) => handleSMSConfigChange('provider', value)}
                  disabled={!smsConfig.enabled}
                  style={{ width: '100%' }}
                >
                  {smsProviders.map(provider => (
                    <Option key={provider.value} value={provider.value}>
                      {provider.label}
                    </Option>
                  ))}
                </Select>
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Sender ID {' '}
                  <Tooltip title="Name or number displayed as sender">
                    <InfoCircleOutlined />
                  </Tooltip>
                  {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <Input 
                  value={smsConfig.senderId}
                  onChange={(e) => handleSMSConfigChange('senderId', e.target.value)}
                  placeholder="e.g., YourApp or +1234567890" 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
          </Row>
        </Card>

        <Card style={{ marginBottom: '16px' }} title="API Configuration">
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  API Key {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <Input.Password 
                  value={smsConfig.apiKey}
                  onChange={(e) => handleSMSConfigChange('apiKey', e.target.value)}
                  placeholder="Enter your API key" 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  API Secret {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <Input.Password 
                  value={smsConfig.apiSecret}
                  onChange={(e) => handleSMSConfigChange('apiSecret', e.target.value)}
                  placeholder="Enter your API secret" 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
          </Row>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              API Endpoint URL {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
            </label>
            <Input 
              value={smsConfig.apiEndpoint}
              onChange={(e) => handleSMSConfigChange('apiEndpoint', e.target.value)}
              placeholder="https://api.provider.com/sms/send" 
              disabled={!smsConfig.enabled}
            />
          </div>
        </Card>

        <Card style={{ marginBottom: '16px' }} title="OTP Parameters">
          <Row gutter={16}>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  OTP Length {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <InputNumber 
                  value={smsConfig.otpLength}
                  onChange={(value) => handleSMSConfigChange('otpLength', value)}
                  min={4} 
                  max={8} 
                  style={{ width: '100%' }} 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Validity (minutes) {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <InputNumber 
                  value={smsConfig.validityDuration}
                  onChange={(value) => handleSMSConfigChange('validityDuration', value)}
                  min={1} 
                  max={60} 
                  style={{ width: '100%' }} 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Retry Limit {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <InputNumber 
                  value={smsConfig.retryLimit}
                  onChange={(value) => handleSMSConfigChange('retryLimit', value)}
                  min={1} 
                  max={10} 
                  style={{ width: '100%' }} 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Rate Limit (per hour) {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
                </label>
                <InputNumber 
                  value={smsConfig.rateLimit}
                  onChange={(value) => handleSMSConfigChange('rateLimit', value)}
                  min={1} 
                  max={100} 
                  style={{ width: '100%' }} 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
          </Row>
        </Card>

        <Card style={{ marginBottom: '16px' }} title="Message Configuration">
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              Message Template{' '}
              <Tooltip title="Use {{otp}} for OTP code and {{domain}} for your domain">
                <InfoCircleOutlined />
              </Tooltip>
              {smsConfig.enabled && <span style={{ color: 'red' }}>*</span>}
            </label>
            <TextArea 
              value={smsConfig.messageTemplate}
              onChange={(e) => handleSMSConfigChange('messageTemplate', e.target.value)}
              rows={3}
              placeholder="Your verification code is #{{otp}} @{{domain}}.com"
              showCount
              maxLength={160}
              disabled={!smsConfig.enabled}
            />
          </div>
          
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Default Language
                </label>
                <Select 
                  value={smsConfig.language}
                  onChange={(value) => handleSMSConfigChange('language', value)}
                  disabled={!smsConfig.enabled}
                  style={{ width: '100%' }}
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
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Auto-Read Support
                </label>
                <Switch 
                  checked={smsConfig.autoRead}
                  onChange={(checked) => handleSMSConfigChange('autoRead', checked)}
                  checkedChildren="Enabled" 
                  unCheckedChildren="Disabled"
                  disabled={!smsConfig.enabled}
                  style={{
                    backgroundColor: (smsConfig.autoRead && smsConfig.enabled) ? "#2E5077" : "#ccc",
                  }}
                />
              </div>
            </Col>
          </Row>
        </Card>

        <Card style={{ marginBottom: '16px' }} title="Security Settings">
          <Alert
            message="Security Recommendations"
            description="Enable OTP hashing for enhanced security. Use HTTPS for all API communications and implement proper audit logging."
            type="info"
            showIcon
            style={{ marginBottom: '16px' }}
          />
          
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  OTP Hashing
                </label>
                <Switch 
                  checked={smsConfig.hashingEnabled}
                  onChange={(checked) => handleSMSConfigChange('hashingEnabled', checked)}
                  checkedChildren="Enabled" 
                  unCheckedChildren="Disabled"
                  disabled={!smsConfig.enabled}
                  style={{
                    backgroundColor: (smsConfig.hashingEnabled && smsConfig.enabled) ? "#2E5077" : "#ccc",
                  }}
                />
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                  Rate Limit Window (seconds)
                </label>
                <InputNumber 
                  value={smsConfig.rateLimitWindow}
                  onChange={(value) => handleSMSConfigChange('rateLimitWindow', value)}
                  min={30} 
                  max={3600} 
                  style={{ width: '100%' }} 
                  disabled={!smsConfig.enabled}
                />
              </div>
            </Col>
          </Row>
        </Card>

        <Card title="Testing & Validation">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Alert
              message="Test Configuration"
              description="Before enabling SMS OTP in production, test your configuration with a sample phone number."
              type="warning"
              showIcon
            />
            
            <Row gutter={16}>
              <Col xs={24} md={16}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                    Test Phone Number
                  </label>
                  <Input 
                    placeholder="+1234567890" 
                    disabled={!smsConfig.enabled}
                    onChange={(e) => {
                      // Store test phone number in component state if needed
                      // This is just for demonstration
                    }}
                  />
                  <small style={{ color: '#8c8c8c' }}>
                    Enter phone number in E.164 format (e.g., +1234567890)
                  </small>
                </div>
              </Col>
              <Col xs={24} md={8}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
                    &nbsp;
                  </label>
                  <Button 
                    type="primary" 
                    icon={<SendOutlined/>}
                    onClick={handleTestSMS}
                    disabled={!smsConfig.enabled}
                    style={{ 
                      width: '100%',
                      backgroundColor: smsConfig.enabled ? '#2E5077' : undefined,
                      borderColor: smsConfig.enabled ? '#2E5077' : undefined
                    }}
                  >
                    Send Test SMS
                  </Button>
                </div>
              </Col>
            </Row>
          </Space>
        </Card>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Space>
            <Button 
              type="primary" 
              size="large"
              icon={<SaveOutlined />}
              onClick={handleSaveConfig}
              disabled={!smsConfig.enabled}
              style={{ 
                backgroundColor: smsConfig.enabled ? '#2E5077' : undefined,
                borderColor: smsConfig.enabled ? '#2E5077' : undefined,
                minWidth: '120px'
              }}
            >
              Save Configuration
            </Button>
            <Button 
              size="large"
              onClick={handleResetConfig}
            >
              Reset to Default
            </Button>
          </Space>
        </div>
      </div>
    </div>
  );
};

export default SMSConfiguration;