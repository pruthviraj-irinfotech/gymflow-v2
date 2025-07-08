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

const AddMembershipForm = ({ onSave }) => {
  const [membership, setMembership] = useState({
    name: "",
    category: "Gym",
    period: "",
    periodType: "Days",
    amount: "",
    signupFee: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMembership((prevMembership) => ({
      ...prevMembership,
      [name]: value,
    }));
  };

  const handleSelectChange = (value, option) => {
    setMembership((prevMembership) => ({
      ...prevMembership,
      [option.name]: value,
    }));
  };

  return (
    <div className="add-membership-form">
      <Row gutter={1}>
        <Col className="gutter-row" span={18}></Col>

        <div>
          <h2>Add Membership</h2>
          <br></br> <label>Membership Name:</label>
          <Input
            name="name"
            value={membership.name}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px" }}
          />
          <br></br>
          <label>Membership Category:</label>
          <br></br>
          <Select
            defaultValue="Gym"
            onChange={handleSelectChange}
            name="category"
            style={{ marginBottom: "10px", inlineSize:"100%" }}
          >
            <Option value="Gym">Gym</Option>
            <Option value="Yoga">Yoga</Option>
            <Option value="Swimming">Swimming</Option>
          </Select>
          <br></br>
          <label>Membership Period:</label>
          <Input
            name="period"
            value={membership.period}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px" }}
          />
          <Select
            defaultValue="Days"
            onChange={handleSelectChange}
            name="periodType"
            style={{ marginBottom: "10px", inlineSize:"100%"  }}
          >
            <Option value="Days">Days</Option>
            <Option value="Months">Months</Option>
            <Option value="Years">Years</Option>
          </Select>
          <br></br>
          <label>Membership Amount:</label>
          <Input
            name="amount"
            value={membership.amount}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px" }}
          />
          <br></br>
          <label>SignUp Fee:</label>
          <br></br>
          <Input
            name="signupFee"
            value={membership.signupFee}
            onChange={handleChange}
            style={{ marginBottom: "10px" }}
          />
          <br></br>
          <label>Membership Description:</label>
          <TextArea
            name="description"
            value={membership.description}
            onChange={handleChange}
            style={{ marginBottom: "10px" }}
          />
          <Button type="primary" onClick={() => onSave(membership)}>
            Save
          </Button>
        </div>
        <br></br>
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
