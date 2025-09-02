import React, { useState } from "react";
import { Table, Button, Modal, Form, Input, Select, DatePicker, Upload, Avatar, Space, Row, Col, message, Checkbox, Card, Divider, Tag} from "antd";
import dayjs from "dayjs";
import { PlusOutlined, UserOutlined, UploadOutlined, KeyOutlined, SafetyOutlined, UserSwitchOutlined} from "@ant-design/icons";
import "../styles/theme.css";
import "../styles/AddUser.css";

const { Option } = Select;
const { TextArea } = Input;

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 8 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 16 },
  },
};

// Available system roles
const SYSTEM_ROLES = [
  {
    value: "super_admin",
    label: "Super Admin",
    color: "#ff4d4f",
    description: "Full system access with all administrative privileges"
  },
  {
    value: "admin",
    label: "Admin", 
    color: "#fa541c",
    description: "Administrative access to most system functions"
  },
  {
    value: "manager",
    label: "Manager",
    color: "#2E5077",
    description: "Management level access to operational functions"
  },
  {
    value: "personal_trainer",
    label: "Personal Trainer",
    color: "#52c41a",
    description: "Access to member management and training functions"
  },
  {
    value: "receptionist",
    label: "Receptionist",
    color: "#1890ff",
    description: "Front desk operations and member registration"
  },
  {
    value: "security",
    label: "Security",
    color: "#722ed1",
    description: "Security monitoring and access control"
  },
  {
    value: "cleaner",
    label: "Cleaner",
    color: "#13c2c2",
    description: "Facility maintenance and cleaning access"
  },
  {
    value: "member",
    label: "Member",
    color: "#eb2f96",
    description: "Basic member access to gym facilities"
  }
];

// Available permissions grouped by modules
const PERMISSION_MODULES = {
  "User Management": [
    "view_users",
    "add_users", 
    "edit_users",
    "delete_users"
  ],
  "Employee Management": [
    "view_employees",
    "add_employees",
    "edit_employees", 
    "delete_employees"
  ],
  "Member Management": [
    "view_members",
    "add_members",
    "edit_members",
    "delete_members"
  ],
  "Financial Management": [
    "view_payments",
    "process_payments",
    "view_reports",
    "generate_reports"
  ],
  "System Administration": [
    "manage_settings",
    "backup_data",
    "system_logs",
    "user_permissions"
  ]
};

// Permission labels for display
const PERMISSION_LABELS = {
  "view_users": "View Users",
  "add_users": "Add Users",
  "edit_users": "Edit Users", 
  "delete_users": "Delete Users",
  "view_employees": "View Employees",
  "add_employees": "Add Employees",
  "edit_employees": "Edit Employees",
  "delete_employees": "Delete Employees",
  "view_members": "View Members",
  "add_members": "Add Members",
  "edit_members": "Edit Members",
  "delete_members": "Delete Members",
  "view_payments": "View Payments",
  "process_payments": "Process Payments",
  "view_reports": "View Reports",
  "generate_reports": "Generate Reports",
  "manage_settings": "Manage Settings",
  "backup_data": "Backup Data",
  "system_logs": "System Logs",
  "user_permissions": "User Permissions"
};

function Employees() {
  const [form] = Form.useForm();
  const [permissionForm] = Form.useForm();
  const [roleForm] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isPermissionModalVisible, setIsPermissionModalVisible] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedEmployeeForRole, setSelectedEmployeeForRole] = useState(null);
  const [employees, setEmployees] = useState([
    {
      key: "1",
      firstName: "John",
      lastName: "Doe",
      role: "Manager",
      email: "john.doe@company.com",
      phone: "+91 9876543210",
      dateOfJoining: "2023-01-15",
      photo: "https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
      address: "123 Tech Street, Bangalore, Karnataka, India",
      permissions: ["view_users", "add_users", "view_employees", "edit_employees", "view_members", "view_payments", "view_reports"],
      systemRoles: ["admin", "manager"]
    },
    {
      key: "2",
      firstName: "Jane",
      lastName: "Smith",
      role: "Personal Trainer",
      email: "jane.smith@company.com",
      phone: "+91 9876543211",
      dateOfJoining: "2022-11-20",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
      address: "456 Business Avenue, Mumbai, Maharashtra, India",
      permissions: ["view_members", "add_members", "edit_members"],
      systemRoles: ["personal_trainer"]
    },
    {
      key: "3",
      firstName: "Mike",
      lastName: "Johnson",
      role: "Security",
      email: "mike.johnson@company.com",
      phone: "+91 9876543212",
      dateOfJoining: "2023-03-10",
      photo: "https://plus.unsplash.com/premium_photo-1722859288966-b00ef70df64b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fHBvcnRyYWl0fGVufDB8fDB8fHww",
      address: "789 Design Plaza, Chennai, Tamil Nadu, India",
      permissions: ["view_members", "system_logs"],
      systemRoles: ["security"]
    },
  ]);

  const [fileList, setFileList] = useState([]);

  const columns = [
    {
      title: "Photo",
      dataIndex: "photo",
      key: "photo",
      width: 80,
      render: (photo) => (
        <Avatar
          size={40}
          icon={<UserOutlined />}
          src={photo}
          style={{ backgroundColor: "#2E5077" }}
        />
      ),
    },
    {
      title: "Name",
      key: "name",
      render: (record) => `${record.firstName} ${record.lastName}`,
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      sorter: (a, b) => a.role.localeCompare(b.role),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 110,

    },
    {
      title: "Date of Joining",
      dataIndex: "dateOfJoining",
      key: "dateOfJoining",
      sorter: (a, b) => new Date(a.dateOfJoining) - new Date(b.dateOfJoining),
    },
    {
      title: "System Roles",
      dataIndex: "systemRoles",
      key: "systemRoles",
      render: (systemRoles) => (
        <div>
          {systemRoles && systemRoles.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {systemRoles.slice(0, 2).map(roleKey => {
                const role = SYSTEM_ROLES.find(r => r.value === roleKey);
                return (
                  <Tag key={roleKey} color={role?.color || 'default'} style={{ margin: 0, fontSize: '11px' }}>
                    {role?.label || roleKey}
                  </Tag>
                );
              })}
              {systemRoles.length > 2 && (
                <Tag color="default" style={{ margin: 0, fontSize: '11px' }}>
                  +{systemRoles.length - 2}
                </Tag>
              )}
            </div>
          ) : (
            <Tag color="default">No roles</Tag>
          )}
        </div>
      ),
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
      ellipsis: true,
    },
    {
      title: "Actions",
      key: "actions",
      render: (record) => (
        <Space>
          <Button
            type="link"
            style={{ color: "#2E5077" }}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleDelete(record.key)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const showModal = () => {
    setIsEditMode(false);
    setEditingEmployee(null);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setIsEditMode(false);
    setEditingEmployee(null);
    form.resetFields();
    setFileList([]);
  };

  const handlePermissionCancel = () => {
    setIsPermissionModalVisible(false);
    setSelectedEmployee(null);
    permissionForm.resetFields();
  };

  const handleEdit = (record) => {
    setIsEditMode(true);
    setEditingEmployee(record);
    form.setFieldsValue({
      ...record,
      dateOfJoining: record.dateOfJoining ? dayjs(record.dateOfJoining) : null,
    });
    setIsModalVisible(true);
  };

  const handleDelete = (key) => {
    Modal.confirm({
      title: "Are you sure you want to delete this employee?",
      onOk() {
        setEmployees(employees.filter((emp) => emp.key !== key));
        message.success("Employee deleted successfully!");
      },
    });
  };

  const onFinish = (values) => {
    if (isEditMode && editingEmployee) {
      // Update existing employee
      const updatedEmployee = {
        ...editingEmployee,
        firstName: values.firstName,
        lastName: values.lastName,
        role: values.role,
        email: values.email,
        phone: values.phone,
        dateOfJoining: values.dateOfJoining
          ? values.dateOfJoining.format("YYYY-MM-DD")
          : "",
        photo: fileList.length > 0 ? URL.createObjectURL(fileList[0].originFileObj) : editingEmployee.photo,
        address: values.address,
      };

      setEmployees(employees.map(emp => 
        emp.key === editingEmployee.key ? updatedEmployee : emp
      ));
      message.success("Employee updated successfully!");
    } else {
      // Add new employee
      const newEmployee = {
        key: Date.now().toString(),
        firstName: values.firstName,
        lastName: values.lastName,
        role: values.role,
        email: values.email,
        phone: values.phone,
        dateOfJoining: values.dateOfJoining
          ? values.dateOfJoining.format("YYYY-MM-DD")
          : "",
        photo: fileList.length > 0 ? URL.createObjectURL(fileList[0].originFileObj) : null,
        address: values.address,
        permissions: [], // Initialize with empty permissions
        systemRoles: [] // Initialize with empty system roles
      };

      setEmployees([...employees, newEmployee]);
      message.success("Employee added successfully!");
    }
    
    handleCancel();
  };

  const onPermissionFinish = (values) => {
    const updatedEmployee = {
      ...selectedEmployee,
      permissions: values.permissions || []
    };

    setEmployees(employees.map(emp => 
      emp.key === selectedEmployee.key ? updatedEmployee : emp
    ));
    
    message.success("Permissions updated successfully!");
    handlePermissionCancel();
  };

  const onRoleAssignSubmit = (values) => {
    if (!selectedEmployeeForRole) return;

    const updatedEmployee = {
      ...selectedEmployeeForRole,
      systemRoles: values.systemRoles || []
    };

    setEmployees(employees.map(emp => 
      emp.key === selectedEmployeeForRole.key ? updatedEmployee : emp
    ));
    
    message.success(`System roles updated for ${selectedEmployeeForRole.firstName} ${selectedEmployeeForRole.lastName}!`);
    setSelectedEmployeeForRole(null);
    roleForm.resetFields();
  };

  const handleEmployeeRoleChange = (employeeKey) => {
    const employee = employees.find(emp => emp.key === employeeKey);
    if (employee) {
      setSelectedEmployeeForRole(employee);
      roleForm.setFieldsValue({
        systemRoles: employee.systemRoles || []
      });
    }
  };

  const handleModuleCheckboxChange = (module, checked) => {
    const currentPermissions = permissionForm.getFieldValue('permissions') || [];
    const modulePermissions = PERMISSION_MODULES[module];
    
    let newPermissions;
    if (checked) {
      // Add all module permissions
      newPermissions = [...new Set([...currentPermissions, ...modulePermissions])];
    } else {
      // Remove all module permissions
      newPermissions = currentPermissions.filter(p => !modulePermissions.includes(p));
    }
    
    permissionForm.setFieldsValue({ permissions: newPermissions });
  };

  const isModuleChecked = (module) => {
    const currentPermissions = permissionForm.getFieldValue('permissions') || [];
    const modulePermissions = PERMISSION_MODULES[module];
    return modulePermissions.every(p => currentPermissions.includes(p));
  };

  const isModulePartiallyChecked = (module) => {
    const currentPermissions = permissionForm.getFieldValue('permissions') || [];
    const modulePermissions = PERMISSION_MODULES[module];
    const hasAny = modulePermissions.some(p => currentPermissions.includes(p));
    const hasAll = modulePermissions.every(p => currentPermissions.includes(p));
    return hasAny && !hasAll;
  };

  const prefixSelector = (
    <Form.Item name="prefix" noStyle>
      +91
    </Form.Item>
  );

  const uploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("You can only upload image files!");
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("Image must be smaller than 2MB!");
        return false;
      }
      setFileList([file]);
      return false;
    },
    fileList,
    onRemove: () => setFileList([]),
  };

  return (
    <div className="register-container">
      <Row gutter={1}>
        <Col className="gutter-row" span={23}>
          <div style={{ padding: "20px 0" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h2 className="heading" style={{ margin: 0, fontSize: "24px" }}>
                Employees List
              </h2>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={showModal}
                style={{
                  backgroundColor: "#2E5077",
                  borderColor: "#2E5077",
                  fontSize: "16px",
                  height: "40px",
                }}
              >
                Add New Employee
              </Button>
            </div>
            <Table
              columns={columns}
              dataSource={employees}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} employees`,
              }}
              scroll={{ x: true }}
              size="middle"
              bordered
            />

            {/* Assign Roles Section */}
            <div style={{ marginTop: '40px' }}>
              <Divider />
              <h2 className="heading" style={{ margin: '0 0 20px 0', fontSize: "24px" }}>
                <UserSwitchOutlined style={{ marginRight: '8px', color: '#2E5077' }} />
                Assign Roles
              </h2>
              
              <Card 
                style={{ 
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  border: '1px solid #e8e8e8',
                  borderRadius: '8px'
                }}
              >
                <Row gutter={24}>
                  <Col span={12}>
                    <Form
                      form={roleForm}
                      layout="vertical"
                      onFinish={onRoleAssignSubmit}
                    >
                      <Form.Item
                        label={<span style={{ fontSize: '16px', fontWeight: '600', color: '#2E5077' }}>Select Employee</span>}
                        name="employeeKey"
                        rules={[{ required: true, message: 'Please select an employee!' }]}
                      >
                        <Select
                          placeholder="Choose an employee to assign roles"
                          style={{ height: '45px' }}
                          onChange={handleEmployeeRoleChange}
                          showSearch
                          optionFilterProp="children"
                        >
                          {employees.map(emp => (
                            <Option key={emp.key} value={emp.key}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Avatar 
                                  size={24} 
                                  src={emp.photo} 
                                  icon={<UserOutlined />}
                                  style={{ backgroundColor: "#2E5077" }}
                                />
                                <span>{emp.firstName} {emp.lastName} - {emp.role}</span>
                              </div>
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>

                      <Form.Item
                        label={<span style={{ fontSize: '16px', fontWeight: '600', color: '#2E5077' }}>System Roles</span>}
                        name="systemRoles"
                      >
                        <Select
                          mode="multiple"
                          placeholder="Select system roles"
                          style={{ minHeight: '45px' }}
                          maxTagCount="responsive"
                        >
                          {SYSTEM_ROLES.map(role => (
                            <Option key={role.value} value={role.value}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div 
                                  style={{ 
                                    width: '12px', 
                                    height: '12px', 
                                    backgroundColor: role.color, 
                                    borderRadius: '2px' 
                                  }}
                                />
                                <span>{role.label}</span>
                              </div>
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>

                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          icon={<UserSwitchOutlined />}
                          style={{
                            backgroundColor: "#2E5077",
                            borderColor: "#2E5077",
                            height: '40px',
                            fontSize: '14px'
                          }}
                          disabled={!selectedEmployeeForRole}
                        >
                          Assign Roles
                        </Button>
                      </Form.Item>
                    </Form>
                  </Col>

                  <Col span={12}>
                    {selectedEmployeeForRole ? (
                      <div>
                        <div style={{ marginBottom: '20px' }}>
                          <h4 style={{ color: '#2E5077', marginBottom: '15px', fontSize: '16px', fontWeight: '600' }}>
                            Selected Employee
                          </h4>
                          <div style={{ 
                            padding: '15px', 
                            background: 'white', 
                            borderRadius: '8px', 
                            border: '1px solid #d9d9d9',
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px' 
                          }}>
                            <Avatar 
                              size={50} 
                              src={selectedEmployeeForRole.photo} 
                              icon={<UserOutlined />}
                              style={{ backgroundColor: "#2E5077" }}
                            />
                            <div>
                              <h4 style={{ margin: 0, color: '#2E5077' }}>
                                {selectedEmployeeForRole.firstName} {selectedEmployeeForRole.lastName}
                              </h4>
                              <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                                {selectedEmployeeForRole.role} • {selectedEmployeeForRole.email}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 style={{ color: '#2E5077', marginBottom: '15px', fontSize: '16px', fontWeight: '600' }}>
                            Current System Roles
                          </h4>
                          <div style={{ 
                            padding: '15px', 
                            background: 'white', 
                            borderRadius: '8px', 
                            border: '1px solid #d9d9d9',
                            minHeight: '60px'
                          }}>
                            {selectedEmployeeForRole.systemRoles && selectedEmployeeForRole.systemRoles.length > 0 ? (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {selectedEmployeeForRole.systemRoles.map(roleKey => {
                                  const role = SYSTEM_ROLES.find(r => r.value === roleKey);
                                  return (
                                    <Tag key={roleKey} color={role?.color || 'default'} style={{ padding: '4px 8px', fontSize: '13px' }}>
                                      {role?.label || roleKey}
                                    </Tag>
                                  );
                                })}
                              </div>
                            ) : (
                              <div style={{ color: '#999', fontStyle: 'italic' }}>
                                No system roles assigned
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        height: '200px',
                        background: 'white',
                        borderRadius: '8px',
                        border: '2px dashed #d9d9d9'
                      }}>
                        <div style={{ textAlign: 'center', color: '#999' }}>
                          <UserSwitchOutlined style={{ fontSize: '48px', marginBottom: '16px' }} />
                          <p style={{ margin: 0, fontSize: '16px' }}>Select an employee to assign roles</p>
                        </div>
                      </div>
                    )}
                  </Col>
                </Row>
              </Card>
            </div>
          </div>
        </Col>
      </Row>

      {/* Employee Add/Edit Modal */}
      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={700}
        destroyOnClose
      >
        <Form
          {...formItemLayout}
          form={form}
          layout="vertical"
          name="addEmployee"
          onFinish={onFinish}
          initialValues={{
            prefix: "91",
          }}
          scrollToFirstError
        >
        <h2>{isEditMode ? "Edit Employee" : "Add New Employee"}</h2>
          <h4 className="heading"style={{marginTop:"0px"}}>Personal Information:</h4>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="First Name"
                name="firstName"
                rules={[
                  {
                    required: true,
                    message: "Please input first name!",
                  },
                ]}
                style={{inlineSize:"150%"}}
              >
                <Input placeholder="First Name" style={{width: "calc(100% - 12px)",border:"black 1px solid"}}/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Last Name"
                name="lastName"
                rules={[
                  {
                    required: true,
                    message: "Please input last name!",
                  },
                ]}
                style={{inlineSize:"150%"}}
              >
                <Input placeholder="Last Name" style={{width: "calc(100% - 12px)",border:"black 1px solid"}}/>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Role"
                name="role"
                rules={[
                  {
                    required: true,
                    message: "Please select role!",
                  },
                ]}
                style={{inlineSize:"150%"}}
              >
                <Select placeholder="Select role" style={{width: "calc(100% - 12px)",border:"black 1px solid", borderRadius:"6px"}}>
                  <Option value="Manager">Manager</Option>
                  <Option value="Personal Trainer">Personal Trainer</Option>
                  <Option value="Receptionist">Receptionist</Option>
                  <Option value="Cleaner">Cleaner</Option>
                  <Option value="Security">Security</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Date of Joining"
                name="dateOfJoining"
                rules={[
                  {
                    required: true,
                    message: "Please select date of joining!",
                  },
                ]}
                style={{inlineSize:"150%"}}
              >
                <DatePicker
                  style={{width: "calc(100% - 12px)", border:"black 1px solid"}}
                  format="YYYY-MM-DD"
                  placeholder="Select date"
                />
              </Form.Item>
            </Col>
          </Row>

          <h4 className="heading"style={{marginTop:"0px"}}>Contact Information:</h4>
          <Row gutter={16}>
          <Col span={12}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                type: "email",
                message: "Please enter valid email!",
              },
              {
                required: true,
                message: "Please input email!",
              },
            ]}
            style={{inlineSize:"150%"}}
          >
            <Input placeholder="Enter email address" style={{width: "calc(100% - 12px)",border:"black 1px solid"}}/>
          </Form.Item>
          </Col>
        <Col span={12}>
          <Form.Item
            label="Phone"
            name="phone"
            rules={[
              {
                required: true,
                message: "Please input phone number!",
              },
            ]}
            style={{inlineSize:"150%"}}
          >
            <Input
              addonBefore={prefixSelector}
              style={{width: "calc(100% - 12px)", border:"black 1px solid", borderRadius:"6px"}}
              placeholder="Phone number"
            />
          </Form.Item>
          </Col>
          </Row>
          <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Address"
            name="address"
            rules={[
              {
                required: true,
                message: "Please input address!",
              },
            ]}
            style={{inlineSize:"150%"}}
          >
            <TextArea
              rows={3}
              placeholder="Enter complete address"
              style={{width: "calc(100% - 12px)",border:"black 1px solid"}}
            />
          </Form.Item>
          </Col>
        <Col span={12}>
          <Form.Item label="Photo" name="photo">
            <Upload {...uploadProps}>
              <Button icon={<UploadOutlined />}style={{inlineSize:"150%"}}>
                Upload Photo (Optional)
              </Button>
            </Upload>
          </Form.Item>
        </Col>
        </Row>
          <Form.Item style={{ textAlign: "right", marginBottom: 0 }}>
            <Space>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  backgroundColor: "#2E5077",
                  borderColor: "#2E5077",
                }}
              >
                {isEditMode ? "Update Employee" : "Add Employee"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Permission Assignment Modal */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SafetyOutlined style={{ color: '#2E5077' }} />
            <span>Assign Permissions</span>
          </div>
        }
        open={isPermissionModalVisible}
        onCancel={handlePermissionCancel}
        footer={null}
        width={800}
        destroyOnClose
      >
        {selectedEmployee && (
          <div>
            <div style={{ marginBottom: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Avatar 
                  size={40} 
                  src={selectedEmployee.photo} 
                  icon={<UserOutlined />}
                  style={{ backgroundColor: "#2E5077" }}
                />
                <div>
                  <h4 style={{ margin: 0, color: '#2E5077' }}>
                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </h4>
                  <p style={{ margin: 0, color: '#666' }}>
                    {selectedEmployee.role} • {selectedEmployee.email}
                  </p>
                </div>
              </div>
            </div>

            <Form
              form={permissionForm}
              layout="vertical"
              onFinish={onPermissionFinish}
            >
              <Form.Item
                name="permissions"
                label={<span style={{ fontSize: '16px', fontWeight: '600' }}>System Permissions</span>}
              >
                <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #d9d9d9', borderRadius: '6px', padding: '16px' }}>
                  {Object.entries(PERMISSION_MODULES).map(([module, permissions]) => (
                    <Card 
                      key={module}
                      size="small" 
                      style={{ marginBottom: '12px', border: '1px solid #e8e8e8' }}
                      title={
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Checkbox
                            checked={isModuleChecked(module)}
                            indeterminate={isModulePartiallyChecked(module)}
                            onChange={(e) => handleModuleCheckboxChange(module, e.target.checked)}
                          />
                          <span style={{ color: '#2E5077', fontWeight: '600' }}>{module}</span>
                        </div>
                      }
                    >
                      <Checkbox.Group style={{ width: '100%' }}>
                        <Row gutter={[16, 8]}>
                          {permissions.map(permission => (
                            <Col span={12} key={permission}>
                              <Checkbox 
                                value={permission}
                                style={{ fontSize: '14px' }}
                              >
                                {PERMISSION_LABELS[permission]}
                              </Checkbox>
                            </Col>
                          ))}
                        </Row>
                      </Checkbox.Group>
                    </Card>
                  ))}
                </div>
              </Form.Item>

              <Form.Item style={{ textAlign: "right", marginTop: '20px', marginBottom: 0 }}>
                <Space>
                  <Button onClick={handlePermissionCancel}>Cancel</Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SafetyOutlined />}
                    style={{
                      backgroundColor: "#2E5077",
                      borderColor: "#2E5077",
                    }}
                  >
                    Update Permissions
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Employees;