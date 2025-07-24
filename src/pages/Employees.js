import React, { useState } from "react";
import { Table, Button, Modal, Form, Input, Select, DatePicker, Upload, Avatar, Space, Row, Col, message,} from "antd";
import dayjs from "dayjs";
import { PlusOutlined, UserOutlined, SearchOutlined, UploadOutlined,} from "@ant-design/icons";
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

function Employees() {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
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
    },
    {
      title: "Date of Joining",
      dataIndex: "dateOfJoining",
      key: "dateOfJoining",
      sorter: (a, b) => new Date(a.dateOfJoining) - new Date(b.dateOfJoining),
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
      };

      setEmployees([...employees, newEmployee]);
      message.success("Employee added successfully!");
    }
    
    handleCancel();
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
          </div>
        </Col>
      </Row>

      <Modal
        // title={isEditMode ? "Edit Employee" : "Add New Employee"}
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
    </div>
  );
}

export default Employees;