import React, { useState } from "react";
import { Input, Button, Select, Row, Col } from "antd";
import "../styles/theme.css";
import { UploadOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";

const props = {
  name: "file",
  action: "https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload",
  headers: {
    authorization: "authorization-text",
  },
  onChange(info) {
    if (info.file.status !== "uploading") {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === "done") {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} file upload failed.`);
    }
  },
};

const { TextArea } = Input;
const { Option } = Select;

const AddMembershipForm = ({ onSave, onCancel }) => {
  const [membership, setMembership] = useState({
    name: "",
    category: "Gym",
    period: "",
    periodType: "Days",
    amount: "",
    signupFee: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMembership((prevMembership) => ({
      ...prevMembership,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSelectChange = (value, option) => {
    setMembership((prevMembership) => ({
      ...prevMembership,
      [option.name]: value,
    }));
    
    // Clear error when user selects
    if (errors[option.name]) {
      setErrors(prev => ({
        ...prev,
        [option.name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required field validations
    if (!membership.name.trim()) {
      newErrors.name = "Membership name is required";
    }
    
    if (!membership.period.trim()) {
      newErrors.period = "Membership period is required";
    } else if (isNaN(membership.period) || Number(membership.period) <= 0) {
      newErrors.period = "Please enter a valid positive number";
    }
    
    if (!membership.amount.trim()) {
      newErrors.amount = "Membership amount is required";
    } else if (isNaN(membership.amount) || Number(membership.amount) <= 0) {
      newErrors.amount = "Please enter a valid positive amount";
    }
    
    // Optional but validated if provided
    if (membership.signupFee && (isNaN(membership.signupFee) || Number(membership.signupFee) < 0)) {
      newErrors.signupFee = "Please enter a valid amount (0 or greater)";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      // Convert the membership data to match the expected format
      const formattedMembership = {
        name: membership.name,
        dateCreated: new Date().toLocaleDateString('en-GB'), // DD/MM/YYYY format
        amount: membership.amount,
        duration: `${membership.period} ${membership.periodType.toLowerCase()}`,
        offers: membership.signupFee ? `Signup Fee: ${membership.signupFee}` : "No signup fee",
        description: membership.description || ""
      };
      
      onSave(formattedMembership);
      message.success("Membership added successfully!");
    } else {
      message.error("Please fill in all required fields correctly");
    }
  };

  const handleCancel = () => {
    setMembership({
      name: "",
      category: "Gym",
      period: "",
      periodType: "Days",
      amount: "",
      signupFee: "",
      description: "",
    });
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="add-membership-form">
      <Row gutter={1}>
        <Col className="gutter-row" span={18}>
          <div>
            <h2 style={{color:"#2E5077"}}>Add Membership</h2>
            <br />
            
            <label>Membership Name: <span style={{color: "red"}}>*</span></label>
            <Input
              name="name"
              value={membership.name}
              onChange={handleChange}
              status={errors.name ? "error" : ""}
              style={{ marginBottom: "5px" }}
              placeholder="Enter membership name"
            />
            {errors.name && <div style={{color: "red", fontSize: "12px", marginBottom: "10px"}}>{errors.name}</div>}
            
            <br />
            <label>Membership Category:</label>
            <br />
            <Select
              value={membership.category}
              onChange={handleSelectChange}
              name="category"
              style={{ marginBottom: "10px", inlineSize:"100%", border:"1px solid #d9d9d9", borderRadius:"8px" }}
            >
              <Option value="Gym">Gym</Option>
              <Option value="Yoga">Yoga</Option>
              <Option value="Swimming">Swimming</Option>
            </Select>
            
            <br />
            <label>Membership Period: <span style={{color: "red"}}>*</span></label>
            <Input
              name="period"
              value={membership.period}
              onChange={handleChange}
              status={errors.period ? "error" : ""}
              style={{ marginBottom: "5px" }}
              placeholder="Enter number (e.g., 30)"
            />
            {errors.period && <div style={{color: "red", fontSize: "12px", marginBottom: "10px"}}>{errors.period}</div>}
            
            <Select
              value={membership.periodType}
              onChange={handleSelectChange}
              name="periodType"
              style={{ marginBottom: "10px", inlineSize:"100%", border:"1px solid #d9d9d9", borderRadius:"8px" }}
            >
              <Option value="Days">Days</Option>
              <Option value="Months">Months</Option>
              <Option value="Years">Years</Option>
            </Select>
            
            <br />
            <label>Membership Amount: <span style={{color: "red"}}>*</span></label>
            <Input
              name="amount"
              value={membership.amount}
              onChange={handleChange}
              status={errors.amount ? "error" : ""}
              style={{ marginBottom: "5px" }}
              placeholder="Enter amount (e.g., 2000)"
            />
            {errors.amount && <div style={{color: "red", fontSize: "12px", marginBottom: "10px"}}>{errors.amount}</div>}
            
            <br />
            <label>SignUp Fee:</label>
            <br />
            <Input
              name="signupFee"
              value={membership.signupFee}
              onChange={handleChange}
              status={errors.signupFee ? "error" : ""}
              style={{ marginBottom: "5px" }}
              placeholder="Enter signup fee (optional)"
            />
            {errors.signupFee && <div style={{color: "red", fontSize: "12px", marginBottom: "10px"}}>{errors.signupFee}</div>}
            
            <br />
            <label>Membership Description:</label>
            <TextArea
              name="description"
              value={membership.description}
              onChange={handleChange}
              style={{ marginBottom: "20px" }}
              placeholder="Enter membership description (optional)"
              rows={4}
            />
            
            <div>
              <Button 
                type="primary" 
                onClick={handleSave}
                style={{ marginRight: "10px", background: "#2E5077" }}
              >
                Save
              </Button>
              <Button onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </div>
        </Col>
        
        <Col className="gutter-row" span={2}></Col>
        
        <Col className="gutter-row" span={4}>
          <Upload {...props}>
            <Button icon={<UploadOutlined />}>Click to Upload</Button>
          </Upload>
        </Col>
      </Row>
    </div>
  );
};

export default AddMembershipForm;