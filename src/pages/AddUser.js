import { Col, DatePicker, Divider, Row } from "antd";
import React, { useState } from "react";
import { Button, Checkbox, Form, Input, Select } from "antd";
import "../styles/theme.css";
import { Link } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import '../styles/AddUser.css';


const style = {
  background: "#0092ff",
  padding: "8px 0",
};

const { Option } = Select;

const formItemLayout = {
  labelCol: {
    xs: {
      span: 24,
    },
    sm: {
      span: 8,
    },
  },
  wrapperCol: {
    xs: {
      span: 24,
    },
    // sm: {
    //   span: 16,
    // },
  },
};
const tailFormItemLayout = {
  wrapperCol: {
    xs: {
      span: 24,
      offset: 0,
    },
    sm: {
      span: 16,
      offset: 8,
    },
  },
};

function AddUser() {
  const [form] = Form.useForm();
  const [sameAsCurrent, setSameAsCurrent] = useState(false);

  const handleCheckboxChange = (e) => {
    setSameAsCurrent(e.target.checked);
    if (e.target.checked) {
      const currentAddress = form.getFieldValue("currentAddress");
      const currentCity = form.getFieldValue("city");
      const currentState = form.getFieldValue("state");
      const currentCountry = form.getFieldValue("country");

      form.setFieldsValue({
        permanentAddress: currentAddress,
        permanentCity: currentCity,
        permanentState: currentState,
        permanentCountry: currentCountry,
      });
    }
  };

  const onFinishClicked = (values) => {
    console.log("Success Received values of form: ", values);
    alert("Registration Successful " + JSON.stringify(values));
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const onChange = (value) => {
    console.log(`selected ${value}`);
  };
  const onSearch = (value) => {
    console.log("search:", value);
  };

  const prefixSelector = (
    <Form.Item name="prefix" noStyle>
      <Select
        style={{
          width: 70,
        }}
      >
        <Option value="91">+91</Option>
        <Option value="47">+47</Option>
      </Select>
    </Form.Item>
  );

  const [autoCompleteResult, setAutoCompleteResult] = useState([]);

  return (
    <div className="register-container">
      <Row gutter={1}>
        <Col className="gutter-row" span={1}></Col>
        <Col className="gutter-row" span={22}>
          <Form
            {...formItemLayout}
            form={form}
            layout={"vertical"}
            name="register"
            onFinish={onFinishClicked}
            onFinishFailed={onFinishFailed}
            initialValues={{
              prefix: "91",
            }}
            scrollToFirstError
          >
            <h4 className="heading">Personal Information :</h4>
            <Form.Item
              label=""
              name="personalInfo"
              className="personal-info-container"
              style={{ marginBottom: 0 }}
              rules={[
                {
                  required: false,
                  message: "",
                },
              ]}
            >
              <Form.Item
                label="First Name:"
                name="firstName"
                rules={[
                  {
                    required: true,
                    message: "Please input your firstname!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)"}}
              >
                <Input placeholder="First Name"/>
              </Form.Item>

              <Form.Item
                label="Last Name:"
                name="lastName"
                rules={[
                  {
                    required: true,
                    message: "Please input your lastname!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Input placeholder="Last Name" />
              </Form.Item>

              <Form.Item
                name="gender"
                label="Gender"
                className="custom-select"
                rules={[
                  {
                    required: true,
                    message: "Please input your gender",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Select placeholder={<SearchOutlined />}>
                  <Option value="male">Male</Option>
                  <Option value="female">Female</Option>
                  <Option value="other">Other</Option>
                  <Option value="other">Prefer not to say</Option>
                </Select>
              </Form.Item>
              <Form.Item name="dob" label="Date of Birth:"
              style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              rules={[
                  {
                    required: true,
                    message: "Please input your DOB!",
                  },
                ]}>
                <DatePicker
                  style={{
                    width: "100%",
                  }}
                  format="YYYY-MM-DD"
                />
              </Form.Item>
            </Form.Item>

            <h4 className="heading">Contact Information :</h4>
            <Form.Item
              label=""
              name="contact"
              className="contact-info-container"
              style={{ marginBottom: 0 }}
              rules={[
                {
                  required: false,
                  message: "",
                },
              ]}
            >
              <Form.Item
                name="phone"
                label="Phone:"
                rules={[
                  {
                    required: true,
                    message: "Please input your phone number!",
                  },
                ]}
              >
                <Input
                  addonBefore={prefixSelector}
                  style={{
                    width: "100%",
                  }}
                />
              </Form.Item>

              <Form.Item name="phone" label="Alternative phone:">
                <Input
                  addonBefore={prefixSelector}
                  style={{
                    width: "100%",
                  }}
                />
              </Form.Item>

              <Form.Item
                name="email"
                label="E-mail"
                rules={[
                  {
                    type: "email",
                    message: "The input is not valid E-mail!",
                  },
                ]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>
              <div className="break"></div>

              <Form.Item
                name="currentAddress"
                label="Current Address"
                rules={[
                  {
                    required: true,
                    message: "Please input your current address!",
                  },
                ]}
              >
                <Input.TextArea placeholder="Enter your current address"/>
              </Form.Item>

              <Form.Item name="city" label="City"rules={[
                  {
                    required: true,
                    message: "Please input your city!",
                  },
                ]}>
                <Input placeholder="Enter your city"/>
              </Form.Item>

              <Form.Item name="state" label="State"rules={[
                  {
                    required: true,
                    message: "Please input your state!",
                  },
                ]}>
                <Select
                  showSearch
                  placeholder="Select state"
                  optionFilterProp="label"
                  className="custom-select"
                  onChange={onChange}
                  onSearch={onSearch}
                  options={[
                    {
                      value: "karnataka",
                      label: "Karnataka",
                    },
                    {
                      value: "kerala",
                      label: "Kerala",
                    },
                    {
                      value: "telangana",
                      label: "Telangana",
                    },
                  ]}
                />
              </Form.Item>

              <Form.Item name="country" label="Country"rules={[
                  {
                    required: true,
                    message: "Please input your country!",
                  },
                ]}>
                <Select
                  placeholder="Select country"
                  className="custom-select"
                >
                  <Option value="India">India</Option>
                  <Option value="UK">United Kingdom</Option>
                  <Option value="USA">United States</Option>
                </Select>
              </Form.Item>

              <Form.Item className="checkbox-add">
                <Checkbox
                  checked={sameAsCurrent}
                  className="custom-select"
                  onChange={handleCheckboxChange}
                >
                  Same as current address
                </Checkbox>
              </Form.Item>

              <Form.Item
                name="permanentAddress"
                label="Permanent Address"
                className="custom-select"
                rules={[
                  { required: true, message: "Please input your permanent address!" },
                ]}
              >
                <Input.TextArea placeholder="Enter your current address" />
              </Form.Item>

              <Form.Item name="permanentCity" label="City" className="custom-select">
                <Input placeholder="Enter your city" />
              </Form.Item>

              <Form.Item name="permanentState" label="State">
                <Select
                  showSearch
                  placeholder="Select state"
                  optionFilterProp="label"
                  className="custom-select"
                  onChange={onChange}
                  onSearch={onSearch}
                  options={[
                    { value: "karnataka", label: "Karnataka" },
                    { value: "kerala", label: "Kerala" },
                    { value: "telangana", label: "Telangana" },
                  ]}
                />
              </Form.Item>

              <Form.Item name="permanentCountry" label="Country">
                <Select
                  placeholder="Select country"
                  className="custom-select"
                >
                  <Option value="India">India</Option>
                  <Option value="UK">United Kingdom</Option>
                  <Option value="USA">United States</Option>
                </Select>
              </Form.Item>
            </Form.Item>
            <div className="btns" style={{ width: "20px" }}>

              <Button className="btn" style={{ backgroundColor: "#2E5077",color:"white", fontSize: "20px", Width: "20px" }} type="primary" danger >
                RESET
              </Button>
              <Button type="primary" htmlType="submit" className="submitBtn btn" style={{ backgroundColor: "#2E5077", fontSize: "20px",color:"white" }}>
                <Link to="/add-user-next-page">Next</Link>
              </Button>
            </div>
          </Form>
        </Col>
        <Col className="gutter-row" span={1}></Col>
      </Row>
      <Divider orientation="right"></Divider>
    </div>
  );
}
export default AddUser;
