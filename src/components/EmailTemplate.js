import React, { useState } from 'react';
import { Form, Input, Select, Button, Steps, Card, Radio, message } from 'antd';
import { CheckOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;
const { Step } = Steps;

const EmailTemplate = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [form] = Form.useForm();
  
  const [templateData, setTemplateData] = useState({
    name: '',
    language: 'English',
    category: 'Marketing',
    headerType: 'none',
    headerText: '',
    body: '',
    footer: '',
    variables: []
  });

  const handleNext = () => {
    form.validateFields().then(() => {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
      }
    }).catch(() => {
      message.error('Please fill in all required fields');
    });
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFormChange = (changedValues, allValues) => {
    setTemplateData({ ...templateData, ...allValues });
  };

  const handleSubmit = () => {
    form.validateFields().then(() => {
      console.log('Template Data:', templateData);
      message.success('Email template submitted successfully!');
    }).catch(() => {
      message.error('Please complete all required fields');
    });
  };

  const detectVariables = (text) => {
    const variableRegex = /\{\{(\w+)\}\}/g;
    const matches = [];
    let match;
    while ((match = variableRegex.exec(text)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    return matches;
  };

  const steps = [
    {
      title: 'Basic Information',
      content: (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Template Information</h2>
          <Form.Item
            label="Template Name"
            name="name"
            rules={[{ required: true, message: 'Please enter template name' }]}
          >
            <Input 
              placeholder="Enter template name"
              style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}
            />
          </Form.Item>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Form.Item
              label="Language"
              name="language"
              style={{ flex: 1 }}
              initialValue="English"
            >
              <Select style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}>
                <Option value="English">English</Option>
                <Option value="Spanish">Hindi</Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Category"
              name="category"
              style={{ flex: 1 }}
              initialValue="Marketing"
            >
              <Select style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}>
                <Option value="Marketing">Marketing</Option>
                <Option value="Utility">Utility</Option>
                <Option value="Authentication">Authentication</Option>
                <Option value="Transactional">Transactional</Option>
              </Select>
            </Form.Item>
          </div>
          <div style={{ 
            backgroundColor: '#f0f8ff', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #1890ff',
            marginTop: '20px'
          }}>
            <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>Template Naming Guidelines</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>Names should be descriptive of the template's purpose</li>
              <li>Use underscores instead of spaces</li>
              <li>Names cannot be changed after submission</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Header Configuration',
      content: (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Header Format</h2>
          <Form.Item name="headerType" initialValue="none">
            <Radio.Group>
              <Radio value="none">None</Radio>
              <Radio value="text">Text</Radio>
              <Radio value="media">Media</Radio>
            </Radio.Group>
          </Form.Item>
          
          {templateData.headerType === 'text' && (
            <Form.Item
              label="Header Text"
              name="headerText"
              rules={[{ max: 60, message: 'Header text is limited to 60 characters' }]}
            >
              <Input 
                placeholder="Enter header text"
                maxLength={60}
                showCount
                style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}
              />
            </Form.Item>
          )}

          <div style={{ 
            backgroundColor: '#f0f8ff', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #1890ff',
            marginTop: '20px'
          }}>
            <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>Header Guidelines</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>Text headers are limited to 60 characters</li>
              <li>Images should be clear and relevant to the message</li>
              <li>Videos should be under 16MB and less than 30 seconds</li>
              <li>Documents should be in PDF format</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Message Body',
      content: (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Email Content</h2>
          <Form.Item
            label="Body"
            name="body"
            rules={[{ required: true, message: 'Please enter email body' }]}
          >
            <TextArea
              rows={8}
              placeholder="Enter your email content here. Use {{variable}} syntax for dynamic content."
              showCount
              maxLength={1024}
              style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}
            />
          </Form.Item>
          
          <Form.Item
            label="Footer Text (Optional)"
            name="footer"
          >
            <Input
              placeholder="Enter footer text"
              maxLength={60}
              showCount
              style={{ borderRadius: '8px', border: '1px solid #d9d9d9'}}
            />
          </Form.Item>

          <div style={{ 
            backgroundColor: '#f0f8ff', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #1890ff',
            marginTop: '20px'
          }}>
            <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>Body Text Guidelines</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>Use clear, concise language</li>
              <li>Footer text is optional and limited to 60 characters</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Review & Submit',
      content: (
        <div>
          <h2 style={{ marginBottom: '20px' }}>Review & Submit</h2>
          
          <div style={{ 
            backgroundColor: '#f0f8ff', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #1890ff',
            marginBottom: '20px'
          }}>
            <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>Before You Submit</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li>Review your template carefully - templates cannot be edited after submission</li>
              <li>Check that your template complies with email guidelines</li>
              <li>Templates typically take 1-2 days, hours or mins for review</li>
            </ul>
          </div>

          <Card title="Template Details" style={{ marginBottom: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
              <strong>Name:</strong> <span>{templateData.name || 'Not specified'}</span>
              <strong>Language:</strong> <span>{templateData.language}</span>
              <strong>Category:</strong> <span>{templateData.category}</span>
              <strong>Header Type:</strong> <span>{templateData.headerType || 'None'}</span>
              {templateData.headerText && (
                <>
                  <strong>Header Text:</strong> <span>{templateData.headerText}</span>
                </>
              )}
            </div>
          </Card>

          <Card title="Template Content">
            <div style={{ marginBottom: '15px' }}>
              <strong>Body:</strong>
              <div style={{ 
                backgroundColor: '#f9f9f9', 
                padding: '10px', 
                borderRadius: '8px',
                marginTop: '5px',
                whiteSpace: 'pre-wrap'
              }}>
                {templateData.body || 'No content specified'}
              </div>
            </div>
            {templateData.footer && (
              <div>
                <strong>Footer:</strong>
                <div style={{ 
                  backgroundColor: '#f9f9f9', 
                  padding: '10px', 
                  borderRadius: '8px',
                  marginTop: '5px'
                }}>
                  {templateData.footer}
                </div>
              </div>
            )}
          </Card>
        </div>
      )
    }
  ];

  return (
    <div style={{ 
      backgroundColor: 'white', 
      padding: '20px', 
      borderRadius: '48px',
      minHeight: '600px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>Create Email Template</h1>
        <Button
          type="text"
          icon={showPreview ? <EyeInvisibleOutlined /> : <EyeOutlined />}
          onClick={() => setShowPreview(!showPreview)}
          style={{ color: '#52c41a' }}
        >
          {showPreview ? 'Hide Preview' : 'Show Preview'}
        </Button>
      </div>
      
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Create a new email template for your marketing campaigns. Templates must be approved before use.
      </p>


          <Steps current={currentStep} style={{ marginBottom: '30px' }}>
            {steps.map((step, index) => (
              <Step 
                key={index} 
                title={step.title} 
                icon={currentStep > index ? <CheckOutlined /> : undefined}
              />
            ))}
          </Steps>
         <div style={{ display: 'flex', gap: '30px'}}>

          <div style={{ minHeight: '400px', flex: 2 }}>
            <Form
              form={form}
              layout="vertical"
              onValuesChange={handleFormChange}
            >
              {steps[currentStep].content}
            </Form>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginTop: '30px',
                paddingTop: '20px',
                borderTop: '1px solid #f0f0f0'
            }}>
                <Button 
                onClick={handleBack} 
                disabled={currentStep === 0}
                style={{ borderRadius: '8px' }}
                >
                Back
                </Button>
                
                {currentStep < steps.length - 1 ? (
                <Button 
                    type="primary" 
                    onClick={handleNext}
                    style={{ 
                    backgroundColor: '#52c41a', 
                    borderColor: '#52c41a',
                    borderRadius: '8px'
                    }}
                >
                    Next
                </Button>
                ) : (
                <Button 
                    type="primary" 
                    onClick={handleSubmit}
                    style={{ 
                    backgroundColor: '#52c41a', 
                    borderColor: '#52c41a',
                    borderRadius: '8px'
                    }}
                >
                    Submit
                </Button>
                )}
            </div>
          </div>

          

            {showPreview && (
            <div style={{ flex: 1, minWidth: '350px' }}>
                <Card 
                title="Email Preview" 
                style={{ 
                    height: 'fit-content',
                    backgroundColor: '#4a5568',
                    color: 'white'
                }}
                headStyle={{ 
                    backgroundColor: '#2d3748', 
                    color: 'white',
                    textAlign: 'center'
                }}
                >
                <div style={{ 
                    backgroundColor: 'white', 
                    color: 'black', 
                    padding: '20px',
                    borderRadius: '8px',
                    minHeight: '300px'
                }}>
                    {templateData.headerType === 'text' && templateData.headerText && (
                    <div style={{ 
                        fontWeight: 'bold', 
                        fontSize: '18px',
                        marginBottom: '15px',
                        paddingBottom: '10px',
                        borderBottom: '1px solid #eee'
                    }}>
                        {templateData.headerText}
                    </div>
                    )}
                    
                    <div style={{ 
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1.6',
                    minHeight: '100px'
                    }}>
                    {templateData.body || 'Your email content will appear here...'}
                    </div>
                    
                    {templateData.footer && (
                    <div style={{ 
                        marginTop: '15px',
                        paddingTop: '10px',
                        borderTop: '1px solid #eee',
                        fontSize: '12px',
                        color: '#666'
                    }}>
                        {templateData.footer}
                    </div>
                    )}
                    
                    <div style={{ 
                    position: 'absolute',
                    bottom: '10px',
                    right: '15px',
                    fontSize: '12px',
                    color: '#999'
                    }}>
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                </div>
                </Card>
            </div>
            )}
        </div>

        
      </div>

  );
};

export default EmailTemplate;