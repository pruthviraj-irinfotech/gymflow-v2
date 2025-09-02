
import React, { useState } from 'react';
import { Card, Button, Modal, Tag, Input, Select, Space, message, Row, Col, Tabs } from 'antd';
import { EyeOutlined, CopyOutlined, SearchOutlined, FilterOutlined } from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

const Templates = () => {
  const [previewModal, setPreviewModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterLanguage, setFilterLanguage] = useState('All');

  // Pre-built email templates
  const preBuiltTemplates = [
    // Marketing Templates
    {
      id: 1,
      name: 'Welcome Email',
      category: 'Marketing',
      language: 'English',
      subject: 'Welcome to {{company}} - Let\'s Get Started!',
      description: 'A warm welcome email for new subscribers',
      tags: ['Welcome', 'Onboarding'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2c3e50; margin-bottom: 10px;">Welcome to {{company}}!</h1>
            <p style="color: #7f8c8d; font-size: 18px;">We're thrilled to have you on board, {{first_name}}!</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #2c3e50; margin-bottom: 15px;">What's Next?</h2>
            <ul style="color: #34495e; line-height: 1.6;">
              <li>Complete your profile setup</li>
              <li>Explore our features and tools</li>
              <li>Join our community forum</li>
              <li>Check out our getting started guide</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 25px 0;">
            <a href="#" style="background: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold;">Get Started Now</a>
          </div>
          
          <div style="border-top: 1px solid #ecf0f1; padding-top: 20px; text-align: center; color: #7f8c8d; font-size: 14px;">
            <p>Need help? Reply to this email or contact our support team.</p>
            <p>Best regards,<br>The {{company}} Team</p>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-top: 1px solid #ecf0f1;">
          <p style="margin: 0; color: #7f8c8d; font-size: 12px;">
            You received this email because you signed up for {{company}}.<br>
            <a href="{{unsubscribe_link}}" style="color: #3498db;">Unsubscribe</a> | 
            <a href="#" style="color: #3498db;">Update Preferences</a>
          </p>
        </div>
      `
    },
    {
      id: 2,
      name: 'Product Launch',
      category: 'Marketing',
      language: 'English',
      subject: '🚀 Exciting News: {{company}} Just Launched Something Amazing!',
      description: 'Announce new product launches to your audience',
      tags: ['Launch', 'Product', 'Announcement'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #e74c3c; margin-bottom: 10px;">🚀 Big News, {{first_name}}!</h1>
            <p style="color: #2c3e50; font-size: 20px; font-weight: bold;">We've just launched our newest product!</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 25px;">
            <h2 style="margin: 0 0 15px 0;">Introducing Our Latest Innovation</h2>
            <p style="margin: 0; font-size: 16px; opacity: 0.9;">Designed specifically for customers like you in {{city}}</p>
          </div>
          
          <div style="margin: 25px 0;">
            <h3 style="color: #2c3e50; margin-bottom: 15px;">What makes it special?</h3>
            <div style="display: grid; gap: 15px;">
              <div style="padding: 15px; border-left: 4px solid #3498db; background: #f8f9fa;">
                <strong style="color: #2c3e50;">✨ Enhanced Performance</strong>
                <p style="margin: 5px 0 0 0; color: #7f8c8d;">50% faster than our previous version</p>
              </div>
              <div style="padding: 15px; border-left: 4px solid #2ecc71; background: #f8f9fa;">
                <strong style="color: #2c3e50;">🔒 Advanced Security</strong>
                <p style="margin: 5px 0 0 0; color: #7f8c8d;">Enterprise-grade protection for your data</p>
              </div>
              <div style="padding: 15px; border-left: 4px solid #f39c12; background: #f8f9fa;">
                <strong style="color: #2c3e50;">🎯 Smart Features</strong>
                <p style="margin: 5px 0 0 0; color: #7f8c8d;">AI-powered tools to boost productivity</p>
              </div>
            </div>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="#" style="background: #e74c3c; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">Explore Now</a>
          </div>
          
          <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107;">
            <p style="margin: 0; color: #856404;"><strong>Limited Time:</strong> Early adopters get 30% off for the first 3 months!</p>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #2c3e50; color: white;">
          <p style="margin: 0 0 10px 0;">Follow us for more updates:</p>
          <div style="margin-bottom: 15px;">
            <a href="#" style="color: #3498db; margin: 0 10px;">Twitter</a>
            <a href="#" style="color: #3498db; margin: 0 10px;">LinkedIn</a>
            <a href="#" style="color: #3498db; margin: 0 10px;">Facebook</a>
          </div>
          <p style="margin: 0; font-size: 12px; opacity: 0.8;">
            <a href="{{unsubscribe_link}}" style="color: #bdc3c7;">Unsubscribe</a>
          </p>
        </div>
      `
    },
    // Transactional Templates
    {
      id: 3,
      name: 'Order Confirmation',
      category: 'Transactional',
      language: 'English',
      subject: 'Order Confirmed - Thank you for your purchase! Order #{{order_id}}',
      description: 'Confirm customer orders with order details',
      tags: ['Order', 'Confirmation', 'Purchase'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #27ae60; margin-bottom: 10px;">✅ Order Confirmed!</h1>
            <p style="color: #2c3e50; font-size: 16px;">Thank you for your purchase, {{first_name}}!</p>
          </div>
          
          <div style="background: #d4edda; border: 1px solid #c3e6cb; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #155724; margin: 0 0 10px 0;">Order Details</h2>
            <p style="margin: 0; color: #155724;"><strong>Order ID:</strong> #{{order_id}}</p>
            <p style="margin: 5px 0 0 0; color: #155724;"><strong>Order Date:</strong> {{current_date}}</p>
          </div>
          
          <div style="border: 1px solid #e9ecef; border-radius: 8px; margin-bottom: 25px;">
            <div style="background: #f8f9fa; padding: 15px; border-bottom: 1px solid #e9ecef;">
              <h3 style="margin: 0; color: #2c3e50;">Items Ordered</h3>
            </div>
            <div style="padding: 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid #e9ecef;">
                <div>
                  <strong style="color: #2c3e50;">Product Name</strong>
                  <p style="margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px;">SKU: PRD-001</p>
                </div>
                <div style="text-align: right;">
                  <p style="margin: 0; color: #2c3e50;">Qty: 2</p>
                  <p style="margin: 5px 0 0 0; color: #2c3e50; font-weight: bold;">$99.98</p>
                </div>
              </div>
              <div style="text-align: right; padding-top: 15px;">
                <p style="margin: 5px 0; color: #7f8c8d;">Subtotal: $99.98</p>
                <p style="margin: 5px 0; color: #7f8c8d;">Shipping: $9.99</p>
                <p style="margin: 5px 0; color: #7f8c8d;">Tax: $5.50</p>
                <h3 style="margin: 10px 0 0 0; color: #2c3e50; border-top: 1px solid #e9ecef; padding-top: 10px;">Total: $115.47</h3>
              </div>
            </div>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h3 style="color: #2c3e50; margin: 0 0 15px 0;">Shipping Information</h3>
            <p style="margin: 0; color: #2c3e50;"><strong>{{first_name}} {{last_name}}</strong></p>
            <p style="margin: 5px 0; color: #7f8c8d;">{{city}}</p>
            <p style="margin: 5px 0; color: #7f8c8d;">Expected delivery: 3-5 business days</p>
          </div>
          
          <div style="text-align: center; margin: 25px 0;">
            <a href="#" style="background: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-right: 15px;">Track Order</a>
            <a href="#" style="background: transparent; color: #3498db; padding: 12px 30px; text-decoration: none; border: 2px solid #3498db; border-radius: 5px; font-weight: bold;">View Details</a>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-top: 1px solid #e9ecef;">
          <p style="margin: 0 0 10px 0; color: #2c3e50;">Questions about your order?</p>
          <p style="margin: 0; color: #7f8c8d; font-size: 14px;">
            Contact us at support@{{company}}.com or call 1-800-123-4567<br>
            <a href="{{unsubscribe_link}}" style="color: #3498db;">Unsubscribe from order updates</a>
          </p>
        </div>
      `
    },
    // Authentication Templates
    {
      id: 4,
      name: 'Password Reset',
      category: 'Authentication',
      language: 'English',
      subject: 'Reset Your {{company}} Password',
      description: 'Secure password reset email template',
      tags: ['Password', 'Security', 'Reset'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #e74c3c; margin-bottom: 10px;">🔒 Password Reset Request</h1>
            <p style="color: #7f8c8d; font-size: 16px;">Hi {{first_name}}, we received a request to reset your password.</p>
          </div>
          
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h3 style="color: #856404; margin: 0 0 10px 0;">⚠️ Security Notice</h3>
            <p style="margin: 0; color: #856404; font-size: 14px;">If you didn't request this password reset, please ignore this email. Your password will remain unchanged.</p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{reset_link}}" style="background: #e74c3c; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">Reset Password</a>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 0 0 10px 0; color: #2c3e50; font-size: 14px;"><strong>Can't click the button?</strong></p>
            <p style="margin: 0; color: #7f8c8d; font-size: 12px; word-break: break-all;">Copy and paste this link into your browser:</p>
            <p style="margin: 5px 0 0 0; color: #3498db; font-size: 12px; word-break: break-all;">{{reset_link}}</p>
          </div>
          
          <div style="text-align: center;">
            <p style="color: #7f8c8d; font-size: 14px; margin: 0;">This link will expire in 1 hour for security reasons.</p>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #2c3e50; color: white;">
          <p style="margin: 0 0 10px 0; font-size: 14px;">Need help with your account?</p>
          <p style="margin: 0; font-size: 12px; opacity: 0.8;">
            Contact our security team at security@{{company}}.com
          </p>
        </div>
      `
    },
    {
      id: 5,
      name: 'Account Verification',
      category: 'Authentication',
      language: 'English',
      subject: 'Verify Your {{company}} Account - Action Required',
      description: 'Account verification email for new registrations',
      tags: ['Verification', 'Account', 'Security'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #27ae60; margin-bottom: 10px;">🎉 Almost There, {{first_name}}!</h1>
            <p style="color: #2c3e50; font-size: 16px;">Just one more step to activate your {{company}} account</p>
          </div>
          
          <div style="background: #d1ecf1; border: 1px solid #bee5eb; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h3 style="color: #0c5460; margin: 0 0 10px 0;">📧 Verify Your Email</h3>
            <p style="margin: 0; color: #0c5460; font-size: 14px;">To complete your registration, please verify your email address: <strong>{{email}}</strong></p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{verification_link}}" style="background: #27ae60; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">Verify My Account</a>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="color: #2c3e50; margin: 0 0 15px 0;">What happens next?</h4>
            <ul style="color: #7f8c8d; margin: 0; padding-left: 20px; line-height: 1.6;">
              <li>Click the verification button above</li>
              <li>You'll be redirected to {{company}}</li>
              <li>Your account will be fully activated</li>
              <li>Start exploring all our features!</li>
            </ul>
          </div>
          
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 8px;">
            <p style="margin: 0; color: #856404; font-size: 13px;">
              <strong>⏰ Time Sensitive:</strong> This verification link expires in 24 hours. 
              If you didn't create an account with {{company}}, please ignore this email.
            </p>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-top: 1px solid #e9ecef;">
          <p style="margin: 0 0 5px 0; color: #2c3e50; font-size: 14px;">Having trouble with verification?</p>
          <p style="margin: 0; color: #7f8c8d; font-size: 12px;">
            Email us at support@{{company}}.com for assistance
          </p>
        </div>
      `
    },
    // Utility Templates
    {
      id: 6,
      name: 'Invoice Reminder',
      category: 'Utility',
      language: 'English',
      subject: 'Payment Reminder: Invoice #{{invoice_id}} - {{company}}',
      description: 'Friendly payment reminder for outstanding invoices',
      tags: ['Invoice', 'Payment', 'Reminder'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #f39c12; margin-bottom: 10px;">📄 Payment Reminder</h1>
            <p style="color: #2c3e50; font-size: 16px;">Hello {{first_name}}, this is a friendly reminder about your pending invoice.</p>
          </div>
          
          <div style="border: 2px solid #f39c12; border-radius: 8px; margin-bottom: 25px; overflow: hidden;">
            <div style="background: #f39c12; color: white; padding: 15px;">
              <h2 style="margin: 0;">Invoice Details</h2>
            </div>
            <div style="padding: 20px; background: white;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                <div>
                  <p style="margin: 0; color: #7f8c8d; font-size: 14px;">Invoice Number</p>
                  <p style="margin: 0; color: #2c3e50; font-weight: bold;">{{invoice_id}}</p>
                </div>
                <div>
                  <p style="margin: 0; color: #7f8c8d; font-size: 14px;">Amount Due</p>
                  <p style="margin: 0; color: #e74c3c; font-weight: bold; font-size: 18px;">${`{amount}`}</p>
                </div>
                <div>
                  <p style="margin: 0; color: #7f8c8d; font-size: 14px;">Due Date</p>
                  <p style="margin: 0; color: #2c3e50; font-weight: bold;">{{due_date}}</p>
                </div>
                <div>
                  <p style="margin: 0; color: #7f8c8d; font-size: 14px;">Service Period</p>
                  <p style="margin: 0; color: #2c3e50; font-weight: bold;">{{service_period}}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div style="background: #d4edda; border: 1px solid #c3e6cb; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h3 style="color: #155724; margin: 0 0 10px 0;">💳 Multiple Payment Options Available</h3>
            <ul style="margin: 0; padding-left: 20px; color: #155724;">
              <li>Online payment via credit card</li>
              <li>Bank transfer</li>
              <li>PayPal or digital wallet</li>
              <li>Auto-pay setup available</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{payment_link}}" style="background: #27ae60; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; margin-right: 15px;">Pay Now</a>
            <a href="{{invoice_link}}" style="background: transparent; color: #3498db; padding: 15px 30px; text-decoration: none; border: 2px solid #3498db; border-radius: 8px; font-weight: bold;">View Invoice</a>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
            <p style="margin: 0 0 10px 0; color: #2c3e50;"><strong>Questions about this invoice?</strong></p>
            <p style="margin: 0; color: #7f8c8d; font-size: 14px;">
              Contact our billing team at billing@{{company}}.com or call {{phone}}<br>
              We're here to help with any payment questions or concerns.
            </p>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-top: 1px solid #e9ecef;">
          <p style="margin: 0 0 5px 0; color: #7f8c8d; font-size: 12px;">
            {{company}} | Billing Department<br>
            This is an automated reminder. Please do not reply to this email.
          </p>
        </div>
      `
    },
    {
      id: 7,
      name: 'Newsletter Template',
      category: 'Marketing',
      language: 'English',
      subject: '📰 {{company}} Monthly Update - {{current_date}}',
      description: 'Monthly newsletter template with company updates',
      tags: ['Newsletter', 'Updates', 'Monthly'],
      body: `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 12px;">
            <h1 style="margin: 0 0 10px 0; font-size: 28px;">{{company}} Newsletter</h1>
            <p style="margin: 0; font-size: 16px; opacity: 0.9;">Monthly insights and updates for {{city}} and beyond</p>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.8;">{{current_date}}</p>
          </div>
          
          <div style="margin-bottom: 30px;">
            <h2 style="color: #2c3e50; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #3498db;">👋 Hello {{first_name}},</h2>
            <p style="color: #34495e; line-height: 1.6; margin: 0;">
              Welcome to our monthly newsletter! We're excited to share the latest updates, 
              product improvements, and industry insights that matter to professionals like you in {{city}}.
            </p>
          </div>
          
          <!-- Featured Article -->
          <div style="background: white; border: 1px solid #e9ecef; border-radius: 8px; margin-bottom: 30px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="background: #3498db; color: white; padding: 15px;">
              <h3 style="margin: 0;">🌟 Featured This Month</h3>
            </div>
            <div style="padding: 25px;">
              <h3 style="color: #2c3e50; margin: 0 0 15px 0;">Revolutionary Updates Coming Your Way</h3>
              <p style="color: #7f8c8d; line-height: 1.6; margin: 0 0 15px 0;">
                This month we're rolling out game-changing features based on feedback from users like you. 
                From enhanced security to improved user experience, here's what's new...
              </p>
              <a href="#" style="color: #3498db; text-decoration: none; font-weight: bold;">Read Full Article →</a>
            </div>
          </div>
          
          <!-- Quick Updates Grid -->
          <div style="margin-bottom: 30px;">
            <h2 style="color: #2c3e50; margin: 0 0 20px 0; padding-bottom: 10px; border-bottom: 2px solid #2ecc71;">📈 Quick Updates</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #2ecc71;">
                <h4 style="color: #2c3e50; margin: 0 0 10px 0;">🎯 AI Features</h4>
                <p style="color: #7f8c8d; margin: 0; font-size: 14px;">Smart recommendations powered by machine learning</p>
              </div>
            </div>
          </div>
          
          <!-- Community Spotlight -->
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="color: #856404; margin: 0 0 15px 0;">🏆 Community Spotlight</h3>
            <p style="color: #856404; margin: 0 0 15px 0;">
              This month we're celebrating our amazing community members who have made significant contributions. 
              Special thanks to all our beta testers and feedback providers!
            </p>
            <a href="#" style="background: #f39c12; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Join Our Community</a>
          </div>
          
          <!-- Upcoming Events -->
          <div style="margin-bottom: 30px;">
            <h2 style="color: #2c3e50; margin: 0 0 20px 0; padding-bottom: 10px; border-bottom: 2px solid #e74c3c;">📅 Upcoming Events</h2>
            <div style="background: white; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px;">
              <div style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f8f9fa;">
                <h4 style="color: #2c3e50; margin: 0 0 5px 0;">Webinar: Advanced Features Workshop</h4>
                <p style="color: #7f8c8d; margin: 0; font-size: 14px;">📅 March 15, 2024 | ⏰ 2:00 PM EST</p>
              </div>
              <div style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f8f9fa;">
                <h4 style="color: #2c3e50; margin: 0 0 5px 0;">Product Demo: New Dashboard</h4>
                <p style="color: #7f8c8d; margin: 0; font-size: 14px;">📅 March 22, 2024 | ⏰ 1:00 PM EST</p>
              </div>
              <div>
                <h4 style="color: #2c3e50; margin: 0 0 5px 0;">User Conference 2024</h4>
                <p style="color: #7f8c8d; margin: 0; font-size: 14px;">📅 April 10-12, 2024 | 📍 San Francisco, CA</p>
              </div>
            </div>
          </div>
          
          <!-- Call to Action -->
          <div style="text-align: center; background: #2c3e50; color: white; padding: 30px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 15px 0;">Ready to explore these new features?</h3>
            <p style="margin: 0 0 20px 0; opacity: 0.9;">Log in to your dashboard and discover what's new!</p>
            <a href="#" style="background: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">Visit Dashboard</a>
          </div>
        </div>
      `,
      footer: `
        <div style="text-align: center; padding: 25px; background: #f8f9fa; border-top: 1px solid #e9ecef;">
          <p style="margin: 0 0 15px 0; color: #2c3e50; font-weight: bold;">Stay Connected</p>
          <div style="margin-bottom: 15px;">
            <a href="#" style="color: #3498db; margin: 0 10px; text-decoration: none;">Website</a> |
            <a href="#" style="color: #3498db; margin: 0 10px; text-decoration: none;">Blog</a> |
            <a href="#" style="color: #3498db; margin: 0 10px; text-decoration: none;">Twitter</a> |
            <a href="#" style="color: #3498db; margin: 0 10px; text-decoration: none;">LinkedIn</a>
          </div>
          <p style="margin: 0; color: #7f8c8d; font-size: 12px;">
            You're receiving this because you subscribed to {{company}} updates.<br>
            <a href="{{unsubscribe_link}}" style="color: #3498db;">Unsubscribe</a> | 
            <a href="#" style="color: #3498db;">Update Preferences</a>
          </p>
        </div>
      `
    }
  ];

  // Filter templates based on search and filters
  const filteredTemplates = preBuiltTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchText.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()));
    
    const matchesCategory = filterCategory === 'All' || template.category === filterCategory;
    const matchesLanguage = filterLanguage === 'All' || template.language === filterLanguage;
    
    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setPreviewModal(true);
  };

  const handleUseTemplate = (template) => {
    // This would typically copy the template data to the email template creator
    message.success(`Template "${template.name}" copied to your email template creator!`);
    console.log('Using template:', template);
  };

  const renderTemplateContent = (content) => {
    if (!content) return null;
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  };

  const categories = ['All', 'Marketing', 'Transactional', 'Authentication', 'Utility'];
  const languages = ['All', 'English', 'Hindi'];

  return (
    <div>
      {/* Header and Filters */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ margin: 0, color: '#262626' }}>Pre-built Email Templates</h3>
            <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
              Ready-to-use professional email templates for various purposes
            </p>
          </div>
          <Tag color="blue">{filteredTemplates.length} Templates</Tag>
        </div>

        {/* Search and Filters */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <Search
            placeholder="Search templates..."
            allowClear
            style={{ minWidth: '250px', flex: 1 }}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Select
            value={filterCategory}
            onChange={setFilterCategory}
            style={{ minWidth: '150px' }}
            prefix={<FilterOutlined />}
          >
            {categories.map(category => (
              <Option key={category} value={category}>{category}</Option>
            ))}
          </Select>
          <Select
            value={filterLanguage}
            onChange={setFilterLanguage}
            style={{ minWidth: '130px' }}
          >
            {languages.map(language => (
              <Option key={language} value={language}>{language}</Option>
            ))}
          </Select>
        </div>
      </div>

      {/* Templates Grid */}
      <Row gutter={[20, 20]}>
        {filteredTemplates.map(template => (
          <Col xs={24} sm={12} lg={8} key={template.id}>
            <Card
              hoverable
              style={{ height: '100%', borderRadius: '8px' }}
              actions={[
                <Button
                  type="text"
                  icon={<EyeOutlined />}
                  onClick={() => handlePreview(template)}
                >
                  Preview
                </Button>,
                <Button
                  type="text"
                  icon={<CopyOutlined />}
                  onClick={() => handleUseTemplate(template)}
                  style={{ color: '#52c41a' }}
                >
                  Use Template
                </Button>
              ]}
            >
              <Card.Meta
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{template.name}</span>
                    <Tag color={
                      template.category === 'Marketing' ? 'blue' :
                      template.category === 'Transactional' ? 'green' :
                      template.category === 'Authentication' ? 'red' : 'orange'
                    }>
                      {template.category}
                    </Tag>
                  </div>
                }
                description={
                  <div>
                    <p style={{ color: '#666', margin: '8px 0 12px 0', fontSize: '14px' }}>
                      {template.description}
                    </p>
                    <div style={{ marginBottom: '10px' }}>
                      {template.tags.map(tag => (
                        <Tag key={tag} size="small" style={{ margin: '2px' }}>
                          {tag}
                        </Tag>
                      ))}
                    </div>
                    <div style={{ fontSize: '12px', color: '#999' }}>
                      <strong>Subject:</strong> {template.subject.length > 50 ? 
                        template.subject.substring(0, 50) + '...' : 
                        template.subject
                      }
                    </div>
                  </div>
                }
              />
            </Card>
            </Col>
          ))}
        {filteredTemplates.length === 0 && (
          <Col span={24}>
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              <p>No templates found matching your criteria.</p>
              <p>Try adjusting your search or filters.</p>
            </div>
          </Col>
        )}
      </Row>

      {/* Preview Modal */}
      <Modal
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',marginRight: '25px' }}>
            <span>Template Preview: {selectedTemplate?.name}</span>
            <Space>
              <Tag color={
                selectedTemplate?.category === 'Marketing' ? 'blue' :
                selectedTemplate?.category === 'Transactional' ? 'green' :
                selectedTemplate?.category === 'Authentication' ? 'red' : 'orange'
              }>
                {selectedTemplate?.category}
              </Tag>
              <Button
                type="primary"
                size="small"
                icon={<CopyOutlined />}
                onClick={() => {
                  handleUseTemplate(selectedTemplate);
                  setPreviewModal(false);
                }}
              >
                Use This Template
              </Button>
            </Space>
          </div>
        }
        open={previewModal}
        onCancel={() => setPreviewModal(false)}
        width={800}
        footer={null}
        style={{ top: 20 }}
      >
        {selectedTemplate && (
          <div>
            {/* Template Info */}
            <div style={{ marginBottom: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '6px' }}>
              <Row gutter={16}>
                <Col span={12}>
                  <strong>Description:</strong> {selectedTemplate.description}
                </Col>
                <Col span={12}>
                  <strong>Language:</strong> {selectedTemplate.language}
                </Col>
              </Row>
              <div style={{ marginTop: '10px' }}>
                <strong>Tags:</strong> {selectedTemplate.tags.map(tag => (
                  <Tag key={tag} size="small" style={{ margin: '2px' }}>{tag}</Tag>
                ))}
              </div>
            </div>

            {/* Subject Preview */}
            <div style={{ marginBottom: '20px' }}>
              <h4>Email Subject:</h4>
              <div style={{ 
                padding: '10px', 
                background: '#e6f7ff', 
                border: '1px solid #91d5ff', 
                borderRadius: '4px',
                fontWeight: 'bold'
              }}>
                {selectedTemplate.subject}
              </div>
            </div>

            {/* Body Preview */}
            <div style={{ marginBottom: '20px' }}>
              <h4>Email Body:</h4>
              <div style={{ 
                border: '1px solid #d9d9d9', 
                borderRadius: '6px',
                maxHeight: '400px',
                overflow: 'auto'
              }}>
                {renderTemplateContent(selectedTemplate.body)}
              </div>
            </div>

            {/* Footer Preview */}
            {selectedTemplate.footer && (
              <div>
                <h4>Email Footer:</h4>
                <div style={{ 
                  border: '1px solid #d9d9d9', 
                  borderRadius: '6px',
                  maxHeight: '200px',
                  overflow: 'auto'
                }}>
                  {renderTemplateContent(selectedTemplate.footer)}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Templates;