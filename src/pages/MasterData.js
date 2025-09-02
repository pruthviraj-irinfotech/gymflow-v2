import React, { useState } from 'react';
import { Card, Table, Button, Modal, Form, Input, Select, Space, message, Popconfirm, Tag, Tabs } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SaveOutlined, AppstoreOutlined, UserOutlined, CreditCardOutlined, VariableOutlined, FileAddOutlined, MailOutlined } from '@ant-design/icons';
import Templates from '../components/Templates'; // Import the Templates component

const { Option } = Select;
const { TabPane } = Tabs;
const { TextArea } = Input;

const MasterDataPage = () => {
  // Template Categories State
  const [templateCategories, setTemplateCategories] = useState([
    { id: 1, name: 'Marketing', description: 'Marketing campaigns and promotions', status: 'Active' },
    { id: 2, name: 'Utility', description: 'Utility bills and notifications', status: 'Active' },
    { id: 3, name: 'Authentication', description: 'Login and security related', status: 'Active' },
    { id: 4, name: 'Transactional', description: 'Purchase confirmations and receipts', status: 'Active' }
  ]);

  // Variables State
  const [variables, setVariables] = useState([
    { id: 1, name: 'first_name', example: 'John', description: 'Customer first name', status: 'Active' },
    { id: 2, name: 'last_name', example: 'Smith', description: 'Customer last name', status: 'Active' },
    { id: 3, name: 'email', example: 'john@example.com', description: 'Customer email address', status: 'Active' },
    { id: 4, name: 'company', example: 'ABC Corp', description: 'Company name', status: 'Active' },
    { id: 5, name: 'phone', example: '+1-234-567-8900', description: 'Phone number', status: 'Active' },
    { id: 6, name: 'city', example: 'New York', description: 'City name', status: 'Active' }
  ]);

  // Roles State
  const [roles, setRoles] = useState([
    { 
      id: 1, 
      name: 'Admin',
      status: 'Active', 
      allowedPages: ['Dashboard', 'Users', 'Templates', 'Reports', 'Settings', 'Master Data'] 
    },
    { 
      id: 2, 
      name: 'Manager',
      status: 'Active', 
      allowedPages: ['Dashboard', 'Templates', 'Reports', 'Users'] 
    },
    { 
      id: 3, 
      name: 'Editor',
      status: 'Inactive', 
      allowedPages: ['Dashboard', 'Templates'] 
    }
  ]);

  // Payment Categories State
  const [paymentCategories, setPaymentCategories] = useState([
    { id: 1, name: 'Subscription', description: 'Monthly/Yearly subscriptions', status: 'Active' },
    { id: 2, name: 'One-time Payment', description: 'Single purchase payments', status: 'Active' },
    { id: 3, name: 'Premium Features', description: 'Additional feature payments', status: 'Active' },
    { id: 4, name: 'API Usage', description: 'Pay-per-use API calls', status: 'Active' }
  ]);

  // Modal States
  const [templateCategoryModal, setTemplateCategoryModal] = useState(false);
  const [variableModal, setVariableModal] = useState(false);
  const [roleModal, setRoleModal] = useState(false);
  const [paymentCategoryModal, setPaymentCategoryModal] = useState(false);

  // Edit States
  const [editingTemplateCategory, setEditingTemplateCategory] = useState(null);
  const [editingVariable, setEditingVariable] = useState(null);
  const [editingRole, setEditingRole] = useState(null);
  const [editingPaymentCategory, setEditingPaymentCategory] = useState(null);

  // Forms
  const [templateCategoryForm] = Form.useForm();
  const [variableForm] = Form.useForm();
  const [roleForm] = Form.useForm();
  const [paymentCategoryForm] = Form.useForm();

  // Available pages for role assignment
  const availablePages = [
    'Dashboard', 'Users', 'Templates', 'Reports', 'Settings', 
    'Master Data', 'Analytics', 'Billing', 'Support', 'API Management'
  ];

  // Variable Functions
  const handleAddVariable = () => {
    setEditingVariable(null);
    variableForm.resetFields();
    setVariableModal(true);
  };

  const handleEditVariable = (record) => {
    setEditingVariable(record);
    variableForm.setFieldsValue(record);
    setVariableModal(true);
  };

  const handleVariableSubmit = (values) => {
    // Check for duplicate variable names
    const isDuplicate = variables.some(variable => 
      variable.name.toLowerCase() === values.name.toLowerCase() && 
      (!editingVariable || variable.id !== editingVariable.id)
    );
    
    if (isDuplicate) {
      message.error('Variable name already exists!');
      return;
    }

    if (editingVariable) {
      setVariables(prev => 
        prev.map(variable => variable.id === editingVariable.id ? { ...variable, ...values } : variable)
      );
      message.success('Variable updated successfully!');
    } else {
      const newVariable = {
        id: Date.now(),
        ...values,
        status: values.status || 'Active'
      };
      setVariables(prev => [...prev, newVariable]);
      message.success('Variable added successfully!');
    }
    setVariableModal(false);
  };

  const handleDeleteVariable = (id) => {
    setVariables(prev => prev.filter(variable => variable.id !== id));
    message.success('Variable deleted successfully!');
  };

  // Template Category Functions
  const handleAddTemplateCategory = () => {
    setEditingTemplateCategory(null);
    templateCategoryForm.resetFields();
    setTemplateCategoryModal(true);
  };

  const handleEditTemplateCategory = (record) => {
    setEditingTemplateCategory(record);
    templateCategoryForm.setFieldsValue(record);
    setTemplateCategoryModal(true);
  };

  const handleTemplateCategorySubmit = (values) => {
    if (editingTemplateCategory) {
      setTemplateCategories(prev => 
        prev.map(cat => cat.id === editingTemplateCategory.id ? { ...cat, ...values } : cat)
      );
      message.success('Template category updated successfully!');
    } else {
      const newCategory = {
        id: Date.now(),
        ...values,
        status: values.status || 'Active'
      };
      setTemplateCategories(prev => [...prev, newCategory]);
      message.success('Template category added successfully!');
    }
    setTemplateCategoryModal(false);
  };

  const handleDeleteTemplateCategory = (id) => {
    setTemplateCategories(prev => prev.filter(cat => cat.id !== id));
    message.success('Template category deleted successfully!');
  };

  // Role Functions
  const handleAddRole = () => {
    setEditingRole(null);
    roleForm.resetFields();
    setRoleModal(true);
  };

  const handleEditRole = (record) => {
    setEditingRole(record);
    roleForm.setFieldsValue(record);
    setRoleModal(true);
  };

  const handleRoleSubmit = (values) => {
    if (editingRole) {
      setRoles(prev => 
        prev.map(role => role.id === editingRole.id ? { ...role, ...values } : role)
      );
      message.success('Role updated successfully!');
    } else {
      const newRole = {
        id: Date.now(),
        ...values,
        status: values.status || 'Active'
      };
      setRoles(prev => [...prev, newRole]);
      message.success('Role added successfully!');
    }
    setRoleModal(false);
  };

  const handleDeleteRole = (id) => {
    setRoles(prev => prev.filter(role => role.id !== id));
    message.success('Role deleted successfully!');
  };

  // Payment Category Functions
  const handleAddPaymentCategory = () => {
    setEditingPaymentCategory(null);
    paymentCategoryForm.resetFields();
    setPaymentCategoryModal(true);
  };

  const handleEditPaymentCategory = (record) => {
    setEditingPaymentCategory(record);
    paymentCategoryForm.setFieldsValue(record);
    setPaymentCategoryModal(true);
  };

  const handlePaymentCategorySubmit = (values) => {
    if (editingPaymentCategory) {
      setPaymentCategories(prev => 
        prev.map(cat => cat.id === editingPaymentCategory.id ? { ...cat, ...values } : cat)
      );
      message.success('Payment category updated successfully!');
    } else {
      const newCategory = {
        id: Date.now(),
        ...values,
        status: values.status || 'Active'
      };
      setPaymentCategories(prev => [...prev, newCategory]);
      message.success('Payment category added successfully!');
    }
    setPaymentCategoryModal(false);
  };

  const handleDeletePaymentCategory = (id) => {
    setPaymentCategories(prev => prev.filter(cat => cat.id !== id));
    message.success('Payment category deleted successfully!');
  };

  // Table Columns
  const templateCategoryColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditTemplateCategory(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this category?"
            onConfirm={() => handleDeleteTemplateCategory(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const variableColumns = [
    {
      title: 'Variable Name',
      dataIndex: 'name',
      key: 'name',
      render: (name) => (
        <code style={{ 
          backgroundColor: '#f5f5f5', 
          padding: '4px 8px', 
          borderRadius: '4px',
        }}>
          {`{{${name}}}`}
        </code>
      )
    },
    {
      title: 'Example Value',
      dataIndex: 'example',
      key: 'example',
      render: (example) => (
        <span style={{ color: '#666', fontStyle: 'italic' }}>{example}</span>
      )
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditVariable(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this variable?"
            onConfirm={() => handleDeleteVariable(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const roleColumns = [
    {
      title: 'Role Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Allowed Pages',
      dataIndex: 'allowedPages',
      key: 'allowedPages',
      render: (pages) => (
        <div>
          {pages.map(page => (
            <Tag key={page} color="blue" style={{ marginBottom: '4px' }}>
              {page}
            </Tag>
          ))}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditRole(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this role?"
            onConfirm={() => handleDeleteRole(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const paymentCategoryColumns = [
    {
      title: 'Category Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditPaymentCategory(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this category?"
            onConfirm={() => handleDeletePaymentCategory(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#F6F4F0', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: 'black' }}>Master Data Management</h1>
        <p style={{ color: '#666', marginTop: '8px' }}>
          Manage template categories, variables, user roles, payment categories, and pre-built templates
        </p>
      </div>

      <Card style={{ backgroundColor: 'white' }}>
        <Tabs
          defaultActiveKey="1" 
          type="card" 
          size="large"
          tabBarStyle={{
            borderRadius: '8px 8px 0 0',
            marginBottom: '0',
            display: 'flex',
            justifyContent: 'space-around',
            gap: '20px',
          }}
        >
          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>
                <MailOutlined />
                Pre-built Templates
              </span>
            } 
            key="1"
          >
            <div style={{ padding: '20px 0' }}>
              <Templates />
            </div>
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>
                <AppstoreOutlined />
                Template Categories
              </span>
            } 
            key="2"
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#262626' }}>Template Category Master Data</h3>
                  <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
                    Manage and organize your template categories
                  </p>
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleAddTemplateCategory}
                  size="large"
                >
                  Add Category
                </Button>
              </div>
              <Table
                columns={templateCategoryColumns}
                dataSource={templateCategories}
                rowKey="id"
                size="middle"
                pagination={{ pageSize: 5, showSizeChanger: true, showQuickJumper: true }}
                bordered
              />
            </div>
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>
                <FileAddOutlined />
                Variables & Examples
              </span>
            } 
            key="3"
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#262626' }}>Variables & Examples Management</h3>
                  <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
                    Create and manage custom variables for email templates
                  </p>
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleAddVariable}
                  size="large"
                >
                  Add Variable
                </Button>
              </div>
              
              <div style={{ 
                backgroundColor: '#f0f8ff', 
                padding: '15px', 
                borderRadius: '8px',
                border: '1px solid #1890ff',
                marginBottom: '20px'
              }}>
                <h4 style={{ color: '#1890ff', margin: '0 0 10px 0' }}>📋 Variable Guidelines</h4>
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#595959' }}>
                  <li>Use only letters, numbers, and underscores in variable names</li>
                  <li>Variable names should be descriptive (e.g., first_name, company)</li>
                  <li>Variables will be replaced with actual values when emails are sent</li>
                  <li>Example values help you visualize how the email will look</li>
                </ul>
              </div>

              <Table
                columns={variableColumns}
                dataSource={variables}
                rowKey="id"
                size="middle"
                pagination={{ pageSize: 8, showSizeChanger: true, showQuickJumper: true }}
                bordered
              />
            </div>
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>
                <UserOutlined />
                User Roles
              </span>
            } 
            key="4"
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#262626' }}>User Roles Management</h3>
                  <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
                    Create and manage user roles with page permissions
                  </p>
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleAddRole}
                  size="large"
                >
                  Add Role
                </Button>
              </div>
              <Table
                columns={roleColumns}
                dataSource={roles}
                rowKey="id"
                size="middle"
                pagination={{ pageSize: 5, showSizeChanger: true, showQuickJumper: true }}
                bordered
              />
            </div>
          </TabPane>

          <TabPane 
            tab={
              <span style={{ display: 'flex', gap: '8px', alignItems: 'center'}}>
                <CreditCardOutlined />
                Payment Categories
              </span>
            } 
            key="5"
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#262626' }}>Payment Categories</h3>
                  <p style={{ color: '#8c8c8c', margin: '4px 0 0 0' }}>
                    Organize and manage different types of payment categories
                  </p>
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleAddPaymentCategory}
                  size="large"
                >
                  Add Category
                </Button>
              </div>
              <Table
                columns={paymentCategoryColumns}
                dataSource={paymentCategories}
                rowKey="id"
                size="middle"
                pagination={{ pageSize: 5, showSizeChanger: true, showQuickJumper: true }}
                bordered
              />
            </div>
          </TabPane>
        </Tabs>
      </Card>

      {/* Variable Modal */}
      <Modal
        title={editingVariable ? 'Edit Variable' : 'Add Custom Variable'}
        open={variableModal}
        onCancel={() => setVariableModal(false)}
        footer={null}
        width={600}
      >
        <Form
          form={variableForm}
          layout="vertical"
          onFinish={handleVariableSubmit}
        >
          <Form.Item
            label={<span style={{ fontWeight: '500' }}>Variable Name</span>}
            name="name"
            rules={[
              { required: true, message: 'Please enter variable name' },
              { pattern: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, and underscores allowed' }
            ]}
          >
            <Input 
              placeholder="Enter variable name (e.g., first_name, company)"
              style={{ 
                borderRadius: '8px', 
              }}
            />
          </Form.Item>
          <div style={{ 
            fontSize: '12px', 
            color: '#666', 
            marginTop: '-15px',
            marginBottom: '15px'
          }}>
            Use only letters, numbers, and underscores. Will appear as <code>{`{{variable_name}}`}</code>
          </div>
          
          <Form.Item
            label="Example Value"
            name="example"
            rules={[{ required: true, message: 'Please enter example value' }]}
          >
            <Input
              placeholder="Enter example value for preview"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <TextArea
              rows={3}
              placeholder="Enter a brief description of this variable"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            label="Status"
            name="status"
            initialValue="Active"
          >
            <Select style={{ borderRadius: '8px' }}>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </Form.Item>

          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setVariableModal(false)}>
                Cancel
              </Button>
              <Button 
                type="primary" 
                htmlType="submit" 
                icon={<SaveOutlined />}
              >
                {editingVariable ? 'Update Variable' : 'Add Variable'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>

      {/* Template Category Modal */}
      <Modal
        title={editingTemplateCategory ? 'Edit Template Category' : 'Add Template Category'}
        open={templateCategoryModal}
        onCancel={() => setTemplateCategoryModal(false)}
        footer={null}
        width={500}
      >
        <Form
          form={templateCategoryForm}
          layout="vertical"
          onFinish={handleTemplateCategorySubmit}
        >
          <Form.Item
            label="Category Name"
            name="name"
            rules={[{ required: true, message: 'Please enter category name' }]}
          >
            <Input placeholder="Enter category name" style={{border:"1px solid #d9d9d9"}}/>
          </Form.Item>
          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={3} placeholder="Enter category description" style={{border:"1px solid #d9d9d9"}}/>
          </Form.Item>
          <Form.Item
            label="Status"
            name="status"
            initialValue="Active"
          >
            <Select style={{border:"1px solid #d9d9d9",borderRadius:"4px"}}>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </Form.Item>
          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setTemplateCategoryModal(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                {editingTemplateCategory ? 'Update' : 'Save'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>

      {/* Role Modal */}
      <Modal
        title={editingRole ? 'Edit Role' : 'Add Role'}
        open={roleModal}
        onCancel={() => setRoleModal(false)}
        footer={null}
        width={600}
      >
        <Form
          form={roleForm}
          layout="vertical"
          onFinish={handleRoleSubmit}
        >
          <Form.Item
            label="Role Name"
            name="name"
            rules={[{ required: true, message: 'Please enter role name' }]}
          >
            <Input placeholder="Enter role name" />
          </Form.Item>
          <Form.Item
            label="Allowed Pages"
            name="allowedPages"
            rules={[{ required: true, message: 'Please select allowed pages' }]}
          >
            <Select
              mode="multiple"
              placeholder="Select allowed pages"
              style={{ width: '100%' }}
            >
              {availablePages.map(page => (
                <Option key={page} value={page}>{page}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            label="Status"
            name="status"
            initialValue="Active"
          >
            <Select>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </Form.Item>
          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setRoleModal(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                {editingRole ? 'Update Role' : 'Add Role'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>

      {/* Payment Category Modal */}
      <Modal
        title={editingPaymentCategory ? 'Edit Payment Category' : 'Add Payment Category'}
        open={paymentCategoryModal}
        onCancel={() => setPaymentCategoryModal(false)}
        footer={null}
        width={500}
      >
        <Form
          form={paymentCategoryForm}
          layout="vertical"
          onFinish={handlePaymentCategorySubmit}
        >
          <Form.Item
            label="Category Name"
            name="name"
            rules={[{ required: true, message: 'Please enter category name' }]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>
          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={3} placeholder="Enter category description" />
          </Form.Item>
          <Form.Item
            label="Status"
            name="status"
            initialValue="Active"
          >
            <Select>
              <Option value="Active">Active</Option>
              <Option value="Inactive">Inactive</Option>
            </Select>
          </Form.Item>
          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setPaymentCategoryModal(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                {editingPaymentCategory ? 'Update' : 'Save'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default MasterDataPage;