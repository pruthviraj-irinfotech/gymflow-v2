import React, { useState, useMemo } from 'react';
import { Form, Input, Select, Button, Steps, Card, message, Tooltip, Switch, Tabs } from 'antd';
import { 
  CheckOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined,
  CodeOutlined,
  EditOutlined
} from '@ant-design/icons';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const { Option } = Select;
const { Step } = Steps;
const { TextArea } = Input;
const { TabPane } = Tabs;

const EmailTemplate = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [bodyEditMode, setBodyEditMode] = useState('visual'); // 'visual' or 'html'
  const [footerEditMode, setFooterEditMode] = useState('visual'); // 'visual' or 'html'
  const [form] = Form.useForm();
  
  const [templateData, setTemplateData] = useState({
    name: '',
    language: 'English',
    category: 'Marketing',
    subject: '',
    body: '',
    bodyHtml: '',
    customFooter: '',
    customFooterHtml: ''
  });

  // React Quill modules configuration
  const quillModules = useMemo(() => ({
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'font': [] }],
        [{ 'size': ['small', false, 'large', 'huge'] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'script': 'sub' }, { 'script': 'super' }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
        [{ 'direction': 'rtl' }],
        [{ 'align': [] }],
        ['link', 'image', 'video'],
        ['blockquote', 'code-block'],
        ['clean'],
        ['variable-picker'] // Custom button for variables
      ],
      handlers: {
        'variable-picker': function() {
          const variables = [
            'first_name', 'last_name', 'email', 'company', 
            'phone', 'city', 'unsubscribe_link', 'current_date'
          ];
          
          const variableName = prompt(`Choose a variable to insert:\n${variables.map((v, i) => `${i + 1}. ${v}`).join('\n')}\n\nEnter the variable name:`);
          
          if (variableName && variables.includes(variableName)) {
            const range = this.quill.getSelection();
            if (range) {
              this.quill.insertText(range.index, `{{${variableName}}}`, 'user');
              this.quill.setSelection(range.index + variableName.length + 4);
            }
          }
        }
      }
    },
    clipboard: {
      matchVisual: false,
    },
    history: {
      delay: 1000,
      maxStack: 50,
      userOnly: true
    }
  }), []);

  // React Quill formats
  const quillFormats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'direction', 'align',
    'link', 'image', 'video',
    'blockquote', 'code-block'
  ];

  const handleNext = () => {
    form.validateFields().then(() => {
      if (currentStep < 2) {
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
      // Use HTML version if available, otherwise use rich text version
      const finalBodyContent = bodyEditMode === 'html' && templateData.bodyHtml 
        ? templateData.bodyHtml 
        : templateData.body;
      
      const finalFooterContent = footerEditMode === 'html' && templateData.customFooterHtml 
        ? templateData.customFooterHtml 
        : templateData.customFooter;

      const finalData = {
        ...templateData,
        body: finalBodyContent,
        customFooter: finalFooterContent,
        editModes: {
          body: bodyEditMode,
          footer: footerEditMode
        }
      };

      console.log('Template Data:', finalData);
      message.success('Email template submitted successfully!');
    }).catch(() => {
      message.error('Please complete all required fields');
    });
  };

  const handleBodyChange = (content, delta, source, editor) => {
    const htmlContent = editor.getHTML();
    form.setFieldValue('body', htmlContent);
    setTemplateData({ ...templateData, body: htmlContent });
  };

  const handleBodyHtmlChange = (e) => {
    const htmlContent = e.target.value;
    form.setFieldValue('bodyHtml', htmlContent);
    setTemplateData({ ...templateData, bodyHtml: htmlContent });
  };

  const handleFooterChange = (content, delta, source, editor) => {
    const htmlContent = editor.getHTML();
    form.setFieldValue('customFooter', htmlContent);
    setTemplateData({ ...templateData, customFooter: htmlContent });
  };

  const handleFooterHtmlChange = (e) => {
    const htmlContent = e.target.value;
    form.setFieldValue('customFooterHtml', htmlContent);
    setTemplateData({ ...templateData, customFooterHtml: htmlContent });
  };

  const handleBodyModeChange = (mode) => {
    setBodyEditMode(mode);
    
    // If switching from visual to HTML, populate HTML field with current rich text content
    if (mode === 'html' && templateData.body && !templateData.bodyHtml) {
      setTemplateData({ ...templateData, bodyHtml: templateData.body });
      form.setFieldValue('bodyHtml', templateData.body);
    }
    
    // If switching from HTML to visual, populate rich text field with current HTML content
    if (mode === 'visual' && templateData.bodyHtml && !templateData.body) {
      setTemplateData({ ...templateData, body: templateData.bodyHtml });
      form.setFieldValue('body', templateData.bodyHtml);
    }
  };

  const handleFooterModeChange = (mode) => {
    setFooterEditMode(mode);
    
    // If switching from visual to HTML, populate HTML field with current rich text content
    if (mode === 'html' && templateData.customFooter && !templateData.customFooterHtml) {
      setTemplateData({ ...templateData, customFooterHtml: templateData.customFooter });
      form.setFieldValue('customFooterHtml', templateData.customFooter);
    }
    
    // If switching from HTML to visual, populate rich text field with current HTML content
    if (mode === 'visual' && templateData.customFooterHtml && !templateData.customFooter) {
      setTemplateData({ ...templateData, customFooter: templateData.customFooterHtml });
      form.setFieldValue('customFooter', templateData.customFooterHtml);
    }
  };

  const insertHtmlVariable = (variableName, isFooter = false) => {
    const variable = `{{${variableName}}}`;
    const textareaId = isFooter ? 'customFooterHtml' : 'bodyHtml';
    const textarea = document.querySelector(`#${textareaId}`);
    
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const currentValue = textarea.value;
      const newValue = currentValue.substring(0, start) + variable + currentValue.substring(end);
      
      if (isFooter) {
        handleFooterHtmlChange({ target: { value: newValue } });
      } else {
        handleBodyHtmlChange({ target: { value: newValue } });
      }
      
      // Set cursor position after the inserted variable
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + variable.length, start + variable.length);
      }, 0);
    }
  };

  const renderHTMLContent = (htmlContent) => {
    if (!htmlContent) return 'Your email content will appear here...';
    return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
  };

  const getCurrentBodyContent = () => {
    return bodyEditMode === 'html' ? templateData.bodyHtml : templateData.body;
  };

  const getCurrentFooterContent = () => {
    return footerEditMode === 'html' ? templateData.customFooterHtml : templateData.customFooter;
  };

  // Custom CSS for Quill editor and HTML editor
  const editorStyles = `
    .ql-toolbar.ql-snow {
      border: 1px solid #d9d9d9;
      border-bottom: none;
      border-radius: 8px 8px 0 0;
    }
    
    .ql-container.ql-snow {
      border: 1px solid #d9d9d9;
      border-top: none;
      border-radius: 0 0 8px 8px;
      font-size: 14px;
    }
    
    .ql-editor {
      min-height: 200px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
    }
    
    .ql-editor.ql-blank::before {
      font-style: normal;
      color: #bfbfbf;
    }
    
    .ql-snow .ql-tooltip {
      z-index: 1000;
    }
    
    /* Custom variable picker button */
    .ql-variable-picker {
      width: 80px;
    }
    
    .ql-variable-picker:before {
      content: "Variables";
      font-size: 11px;
    }

    .html-editor-container {
      border: 1px solid #d9d9d9;
      border-radius: 8px;
      position: relative;
    }

    .html-editor-toolbar {
      background: #fafafa;
      border-bottom: 1px solid #d9d9d9;
      padding: 8px 12px;
      border-radius: 8px 8px 0 0;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .variable-btn {
      background: #f0f0f0;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 11px;
      cursor: pointer;
      color: #666;
      transition: all 0.2s;
    }

    .variable-btn:hover {
      background: #e6f7ff;
      border-color: #1890ff;
      color: #1890ff;
    }

    .html-textarea {
      min-height: 200px !important;
      border: none !important;
      border-radius: 0 0 8px 8px !important;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 13px;
      line-height: 1.4;
    }

    .html-textarea:focus {
      box-shadow: none !important;
      border: none !important;
    }

    .editor-mode-tabs .ant-tabs-tab {
      display: flex !important;
      align-items: center;
      gap: 6px;
    }

    .editor-mode-tabs .ant-tabs-tab-btn {
      display: flex;
      align-items: center;
      gap: 6px;
    }
  `;

  const VariableToolbar = ({ onInsert }) => {
    const variables = [
      'first_name', 'last_name', 'email', 'company', 
      'phone', 'city', 'unsubscribe_link', 'current_date'
    ];

    return (
      <div className="html-editor-toolbar">
        <span style={{ fontSize: '12px', color: '#666', marginRight: '8px' }}>Insert Variable:</span>
        {variables.map(variable => (
          <button
            key={variable}
            type="button"
            className="variable-btn"
            onClick={() => onInsert(variable)}
          >
            {`{{${variable}}}`}
          </button>
        ))}
      </div>
    );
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
                <Option value="Hindi">Hindi</Option>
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
      title: 'Message Body',
      content: (
        <div>
          <style>{editorStyles}</style>
          <h2 style={{ marginBottom: '20px' }}>Email Content</h2>
          
          <Form.Item
            label="Subject"
            name="subject"
            rules={[{ required: true, message: 'Please enter email subject' }]}
          >
            <Input
              placeholder="Enter email subject line"
              maxLength={200}
              showCount
              style={{ borderRadius: '8px', border: '1px solid #d9d9d9' }}
            />
          </Form.Item>

          <Form.Item
            label={<span>Email Body <span style={{ color: '#ff4d4f' }}>*</span></span>}
            name="body"
            rules={[{ 
              required: true, 
              validator: () => {
                const hasVisualContent = templateData.body && templateData.body.trim() !== '<p><br></p>' && templateData.body.trim() !== '';
                const hasHtmlContent = templateData.bodyHtml && templateData.bodyHtml.trim() !== '';
                
                if ((bodyEditMode === 'visual' && hasVisualContent) || (bodyEditMode === 'html' && hasHtmlContent)) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Please enter email body content'));
              }
            }]}
          >
            <div>
              <Tabs 
                activeKey={bodyEditMode} 
                onChange={handleBodyModeChange}
                className="editor-mode-tabs"
                style={{ marginBottom: '10px' }}
              >
                <TabPane 
                  tab={<span><EditOutlined />Visual Editor</span>} 
                  key="visual"
                />
                <TabPane 
                  tab={<span><CodeOutlined />HTML Code</span>} 
                  key="html"
                />
              </Tabs>

              {bodyEditMode === 'visual' ? (
                <ReactQuill
                  theme="snow"
                  value={templateData.body}
                  onChange={handleBodyChange}
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Start typing your email content here. Use the toolbar above for rich text formatting, or click 'Variables' to insert dynamic content like {{first_name}}."
                  style={{ minHeight: '300px' }}
                />
              ) : (
                <div className="html-editor-container">
                  <VariableToolbar onInsert={(variable) => insertHtmlVariable(variable, false)} />
                  <TextArea
                    id="bodyHtml"
                    value={templateData.bodyHtml}
                    onChange={handleBodyHtmlChange}
                    placeholder="Enter your HTML code here. You can use variables like {{first_name}}, {{email}}, etc."
                    className="html-textarea"
                    rows={12}
                  />
                </div>
              )}
            </div>
          </Form.Item>

          <Form.Item
            label="Custom Footer"
            name="customFooter"
            tooltip="Additional footer content like unsubscribe links or legal notices."
          >
            <div>
              <Tabs 
                activeKey={footerEditMode} 
                onChange={handleFooterModeChange}
                className="editor-mode-tabs"
                size="small"
                style={{ marginBottom: '10px' }}
              >
                <TabPane 
                  tab={<span><EditOutlined />Visual</span>} 
                  key="visual"
                />
                <TabPane 
                  tab={<span><CodeOutlined />HTML</span>} 
                  key="html"
                />
              </Tabs>

              {footerEditMode === 'visual' ? (
                <ReactQuill
                  theme="snow"
                  value={templateData.customFooter}
                  onChange={handleFooterChange}
                  modules={{
                    toolbar: [
                      ['bold', 'italic', 'underline'],
                      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                      [{ 'align': [] }],
                      ['link'],
                      [{ 'color': [] }],
                      [{ 'size': ['small', false, 'large'] }],
                      ['clean']
                    ]
                  }}
                  formats={['bold', 'italic', 'underline', 'list', 'bullet', 'align', 'link', 'color', 'size']}
                  placeholder="Enter footer content such as unsubscribe links, company information, or legal notices..."
                  style={{ minHeight: '150px' }}
                />
              ) : (
                <div className="html-editor-container">
                  <VariableToolbar onInsert={(variable) => insertHtmlVariable(variable, true)} />
                  <TextArea
                    id="customFooterHtml"
                    value={templateData.customFooterHtml}
                    onChange={handleFooterHtmlChange}
                    placeholder="Enter footer HTML code here. You can use variables like {{unsubscribe_link}}, {{company}}, etc."
                    className="html-textarea"
                    rows={6}
                  />
                </div>
              )}
            </div>
          </Form.Item>

          <div style={{ 
            backgroundColor: '#f0f8ff', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #1890ff',
            marginTop: '20px'
          }}>
            <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>Dual Editor Features</h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li><strong>Visual Editor:</strong> WYSIWYG rich text editor with formatting toolbar and variable insertion</li>
              <li><strong>HTML Editor:</strong> Direct HTML code editing with variable buttons for quick insertion</li>
              <li><strong>Seamless Switching:</strong> Switch between modes while preserving your content</li>
              <li><strong>Variable Support:</strong> Both editors support dynamic variables like {`{first_name}`}, {`{email}`}, etc.</li>
              <li><strong>Preview Integration:</strong> Live preview updates regardless of which editor you're using</li>
            </ul>
          </div>
          
          <div style={{ 
            backgroundColor: '#fff7e6', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #ffa940',
            marginTop: '15px'
          }}>
            <h4 style={{ color: '#fa8c16', margin: '0 0 10px 0' }}>Available Variables</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '14px' }}>
              <div><code>{`{first_name}`}</code> - Recipient's first name</div>
              <div><code>{`{last_name}`}</code> - Recipient's last name</div>
              <div><code>{`{email}`}</code> - Recipient's email address</div>
              <div><code>{`{company}`}</code> - Company name</div>
              <div><code>{`{phone}`}</code> - Phone number</div>
              <div><code>{`{city}`}</code> - City location</div>
              <div><code>{`{unsubscribe_link}`}</code> - Unsubscribe URL</div>
              <div><code>{`{current_date}`}</code> - Current date</div>
            </div>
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
              <li>Templates typically take 1-2 days for review and approval</li>
              <li>The system will use your preferred editor mode (Visual or HTML) for final submission</li>
            </ul>
          </div>

          <Card title="Template Details" style={{ marginBottom: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
              <strong>Name:</strong> <span>{templateData.name || 'Not specified'}</span>
              <strong>Language:</strong> <span>{templateData.language}</span>
              <strong>Category:</strong> <span>{templateData.category}</span>
              <strong>Subject:</strong> <span>{templateData.subject || 'Not specified'}</span>
              <strong>Body Editor Mode:</strong> <span style={{ textTransform: 'capitalize' }}>{bodyEditMode}</span>
              <strong>Footer Editor Mode:</strong> <span style={{ textTransform: 'capitalize' }}>{footerEditMode}</span>
            </div>
          </Card>

          <Card title="Content Preview">
            <div style={{ marginBottom: '15px' }}>
              <strong>Email Body:</strong>
              <div style={{ 
                backgroundColor: '#f9f9f9', 
                padding: '15px', 
                borderRadius: '8px',
                marginTop: '10px',
                border: '1px solid #e8e8e8',
                minHeight: '100px'
              }}>
                {renderHTMLContent(getCurrentBodyContent())}
              </div>
            </div>
            
            {(templateData.customFooter || templateData.customFooterHtml) && (
              <div>
                <strong>Footer:</strong>
                <div style={{ 
                  backgroundColor: '#f9f9f9', 
                  padding: '15px', 
                  borderRadius: '8px',
                  marginTop: '10px',
                  border: '1px solid #e8e8e8'
                }}>
                  {renderHTMLContent(getCurrentFooterContent())}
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
        Create a new email template with rich text formatting and HTML support. Templates must be approved before use.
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
                Submit Template
              </Button>
            )}
          </div>
        </div>

        {showPreview && (
          <div style={{ flex: 1,  }}>
            <Card 
              title="Live Preview" 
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
                {templateData.subject && (
                  <div style={{ 
                    fontWeight: 'bold', 
                    fontSize: '16px',
                    marginBottom: '15px',
                    paddingBottom: '10px',
                    borderBottom: '1px solid #eee',
                    color: '#1890ff'
                  }}>
                    Subject: {templateData.subject}
                  </div>
                )}
                
                <div style={{ 
                  lineHeight: '1.6',
                  minHeight: '100px',
                  marginBottom: '20px'
                }}>
                  {renderHTMLContent(getCurrentBodyContent())}
                </div>
                
                {getCurrentFooterContent() && (
                  <div style={{ 
                    fontSize: '12px', 
                    color: '#666',
                    marginTop: '20px',
                    borderTop: '1px solid #eee',
                    paddingTop: '15px'
                  }}>
                    {renderHTMLContent(getCurrentFooterContent())}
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