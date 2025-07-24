import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Form, Input, Select, Button, Checkbox, Row, Col, Divider } from 'antd';
import "../styles/AddUserNextPage.css";
import PaymentConfirm from "./PaymentConfirm";

const { Option } = Select;
const { TextArea } = Input;

// Function to convert number to words
const convertNumberToWords = (num) => {
  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
  ];
  const tens = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
  ];
  const thousands = ["", "Thousand", "Million", "Billion"];

  if (num === 0) return "Zero";

  let result = "";
  let i = 0;

  // Process each chunk of 3 digits (thousands, millions, etc.)
  while (num > 0) {
    if (num % 1000 !== 0) {
      result = `${convertChunk(num % 1000)} ${thousands[i]} ${result}`;
    }
    num = Math.floor(num / 1000);
    i++;
  }

  return result.trim();
};

// Function to convert a chunk of 3 digits into words
const convertChunk = (num) => {
  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
  ];
  const tens = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
  ];

  let result = "";

  if (num > 99) {
    result += ones[Math.floor(num / 100)] + " Hundred ";
    num = num % 100;
  }

  if (num > 19) {
    result += tens[Math.floor(num / 10)] + " ";
    num = num % 10;
  }

  if (num > 0) {
    result += ones[num] + " ";
  }

  return result.trim();
};

function AddUserNextPage() {
  const [form] = Form.useForm();
  const formRef = useRef();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [check, setCheck] = useState(false);
  const [popupData, setPopupData] = useState({
    totalAmount: "",
    amountPaid: "",
    due: "",
  });
  const [totalAmount, setTotalAmount] = useState(""); // Track total amount as a string
  const [selctedOffer, setselectedOffer] = useState(false);
  const [amountPaid, setAmountPaid] = useState(""); // Track amount paid separately
  const [baseAmount, setBaseAmount] = useState(""); // Track base amount
  const [discountAmount, setDiscountAmount] = useState(""); // Track discount amount
  const [taxAmount, setTaxAmount] = useState(""); // Track tax amount
  const [discountType, setDiscountType] = useState(""); // Track discount type
  const [amountInWords, setAmountInWords] = useState(""); // Track amount in words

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

  // Function to calculate total amount
  const calculateTotalAmount = (amount, discount, tax, discountType) => {
    const baseAmt = parseFloat(amount) || 0;
    const discountAmt = parseFloat(discount) || 0;
    const taxAmt = parseFloat(tax) || 0;
    
    let finalDiscount = 0;
    
    if (discountType === "percentage") {
      // Calculate percentage discount
      finalDiscount = Math.round((baseAmt * discountAmt) / 100, 2);
    } else if (discountType === "amount") {
      // Use direct amount discount
      finalDiscount = discountAmt;
    }
    
    // Total Amount = Amount - Discount + Tax
    const total = baseAmt - finalDiscount + taxAmt;
    return total >= 0 ? total : 0; // Ensure total is not negative
  };

  const handleCheck = (e) => {
    setCheck(e.target.checked);
    // Reset amount paid when checkbox state changes
    if (!e.target.checked) {
      setAmountPaid("");
    }
  };

  const handleoffer = (value) => {
    setDiscountType(value);
    
    if (value && value !== "") {
      setselectedOffer(true);
    } else {
      setselectedOffer(false);
      setDiscountAmount("");
      // Recalculate total when discount is removed
      const newTotal = calculateTotalAmount(baseAmount, "", taxAmount, "");
      setTotalAmount(newTotal.toString());
      updateAmountInWords(newTotal);
    }
  };

  const resetForm = () => {
    form.resetFields();
    setAmountPaid("");
    setCheck(false);
    setBaseAmount("");
    setDiscountAmount("");
    setTaxAmount("");
    setTotalAmount("");
    setDiscountType("");
    setselectedOffer(false);
    setAmountInWords("");
  };

  const handlePayClick = (e) => {
    e.preventDefault();

    form.validateFields()
      .then((values) => {
        let finalAmountPaid;
        let due;

        if (check) {
          // If checkbox is selected, use the amount paid from input
          finalAmountPaid = parseFloat(amountPaid) || 0;
          due = parseFloat(totalAmount) - finalAmountPaid;
        } else {
          // If checkbox is not selected, amount paid equals total amount
          finalAmountPaid = parseFloat(totalAmount) || 0;
          due = 0;
        }

        setPopupData({
          totalAmount: parseFloat(totalAmount),
          amountPaid: finalAmountPaid,
          due: due,
        });

        setIsModalVisible(true);
      })
      .catch((errorInfo) => {
        console.log('Validation failed:', errorInfo);
      });
  };

  const closePopup = () => {
    setIsModalVisible(false);
  };

  const handlePopupChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...popupData, [name]: parseFloat(value) || 0 };
    
    // Recalculate due amount when total amount or amount paid changes
    if (name === 'totalAmount' || name === 'amountPaid') {
      updatedData.due = updatedData.totalAmount - updatedData.amountPaid;
    }
    
    setPopupData(updatedData);
  };

  const confirmPayment = () => {
    console.log("Payment confirmed:", popupData);
    closePopup();
  };

  const updateAmountInWords = (amount) => {
    const words = amount ? convertNumberToWords(parseFloat(amount)) : "";
    setAmountInWords(words);
  };

  const handleAmountChange = (value) => {
    setBaseAmount(value ? value.toString() : "");
    
    // Recalculate total amount
    const newTotal = calculateTotalAmount(value, discountAmount, taxAmount, discountType);
    setTotalAmount(newTotal.toString());
    updateAmountInWords(newTotal);
  };

  const handleDiscountChange = (e) => {
    let value = e.target.value;
    // Remove non-numeric characters (allow decimals)
    value = value.replace(/[^0-9.]/g, "");
    
    setDiscountAmount(value);
    
    // Recalculate total amount
    const newTotal = calculateTotalAmount(baseAmount, value, taxAmount, discountType);
    setTotalAmount(newTotal.toString());
    updateAmountInWords(newTotal);
  };

  const handleTaxChange = (value) => {
    setTaxAmount(value ? value.toString() : "");
    
    // Recalculate total amount
    const newTotal = calculateTotalAmount(baseAmount, discountAmount, value, discountType);
    setTotalAmount(newTotal.toString());
    updateAmountInWords(newTotal);
  };

  const handleAmountPaidChange = (e) => {
    setAmountPaid(e.target.value);
  };

  const onFinish = (values) => {
    console.log('Form submitted:', values);
    // Handle form submission
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Form submission failed:', errorInfo);
  };

  return (
    <div className="payment-container">
      <Row gutter={1}>
        <Col className="gutter-row" span={1}></Col>
        <Col className="gutter-row" span={22}>
          <Form
            {...formItemLayout}
            form={form}
            layout={"vertical"}
            name="payment"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            scrollToFirstError
          >
            <h4 className="heading">Payment Information:</h4>
            <Form.Item
              label=""
              name="membershipInfo"
              className="membership-info-container"
              style={{ marginBottom: 0 }}
            >
              <Form.Item
                label="Membership Type"
                name="membershipType"
                rules={[
                  {
                    required: true,
                    message: "Please select membership type!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Select placeholder="Select Membership Type">
                  <Option value="basic">Basic</Option>
                  <Option value="bronze">Bronze</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="Membership Period"
                name="membershipPeriod"
                rules={[
                  {
                    required: true,
                    message: "Please select membership period!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Select placeholder="Select Period">
                  <Option value="1m">1 month</Option>
                  <Option value="2m">2 months</Option>
                  <Option value="3m">3 months</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="Amount"
                name="amount"
                rules={[
                  {
                    required: true,
                    message: "Please enter amount!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Input
                  placeholder="0"
                  value={baseAmount}
                  onChange={handleAmountChange}
                  addonAfter="Rs"
                  
                />
              </Form.Item>

              <Form.Item
                label="Tax Amount"
                name="taxAmount"
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Input
                  placeholder="0"
                  value={taxAmount}
                  onChange={handleTaxChange}
                  addonAfter="Rs"
                />
              </Form.Item>
            </Form.Item>

            <Form.Item
              label=""
              name="amountInfo"
              className="membership-info-container"
              style={{ marginBottom: 0 }}
            >

              <Form.Item
                label="Offer/Discount"
                name="offerType"
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Select 
                  placeholder="Select Offer" 
                  value={discountType}
                  onChange={handleoffer}
                  allowClear
                  style={{ display: "inline-block", width: "calc(50% - 12px)" }}
                >
                  <Option value="percentage">Percentage (%)</Option>
                  <Option value="amount">Amount (Rs)</Option>
                </Select>
              </Form.Item>

              {selctedOffer && (
                <Form.Item
                  label="Discount Value"
                  name="discountValue"
                  style={{ display: "inline-block", width: "calc(50% - 12px)" }}
                >
                  <Input 
                    placeholder="Enter discount value"
                    value={discountAmount}
                    onChange={handleDiscountChange}
                  />
                </Form.Item>
              )}

              <Form.Item
                label="Total Amount"
                name="totalAmount"
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Input
                  placeholder="0"
                  value={totalAmount}
                  onChange={handleAmountChange}
                  readOnly
                  addonAfter="Rs"
                />
              </Form.Item>
            </Form.Item>

            <Form.Item
              label=""
              name="paymentInfo"
              className="payment-info-container"
              style={{ marginBottom: 0 }}
            >
              <Form.Item
                label="Payment Type"
                name="paymentType"
                rules={[
                  {
                    required: true,
                    message: "Please select payment type!",
                  },
                ]}
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <Select placeholder="Select Payment Type"style={{ display: "inline-block", width: "calc(50% - 12px)" }}>
                  <Option value="Cash">Cash</Option>
                  <Option value="UPI">UPI</Option>
                  <Option value="Scan">Scan</Option>
                </Select>
              </Form.Item>

              <Form.Item name="markAsDue" valuePropName="checked">
                <Checkbox checked={check} onChange={handleCheck} style={{color:"black",fontSize:"18px"}}>
                  Mark As Due ?
                </Checkbox>
              </Form.Item>

              {check && (
                <Form.Item
                  label="Amount Paid"
                  name="amountPaid"
                  rules={[
                    {
                      required: true,
                      message: "Please enter amount paid!",
                    },
                  ]}
                  style={{ display: "inline-block", width: "calc(50% - 12px)" }}
                >
                  <Input
                    placeholder="Enter amount paid"
                    value={amountPaid}
                    onChange={handleAmountPaidChange}
                    style={{ display: "inline-block", width: "calc(50% - 12px)" }}
                  />
                </Form.Item>
              )}

              <Form.Item
                label="Comment"
                name="comment"
                style={{ display: "inline-block", width: "calc(50% - 12px)" }}
              >
                <TextArea rows={4} placeholder="Add comment..." />
              </Form.Item>

              <Form.Item
                label="Total Amount in Words"
                name="amountInWords"
              >
                <Input
                  placeholder="Amount in words"
                  value={amountInWords}
                  style={{ backgroundColor: "transparent" }}
                  readOnly
                  
                />
              </Form.Item>
            </Form.Item>
            <div className="btns" style={{ width: "20px" }}>
              <Button className="btn" style={{ backgroundColor: "#2E5077", marginRight: '10px' }} type="primary">
                <Link to="/add-user" style={{ color: "white", fontSize: "20px" }}>
                  Previous
                </Link>
              </Button>

              <Button className="btn" style={{ backgroundColor: "#2E5077",color:"white", fontSize: "20px", Width: "20px" }} type="primary" onClick={resetForm} >
                Reset
              </Button>
              <Button className="btn" style={{ backgroundColor: "#2E5077",color:"white", fontSize: "20px" }} type="primary" onClick={handlePayClick} >
                Pay
              </Button>
            </div>
          </Form>
        </Col>
        <Col className="gutter-row" span={1}></Col>
      </Row>
      <Divider orientation="right"></Divider>

      {/* PaymentConfirm Modal */}
      {isModalVisible && (
        <PaymentConfirm
          isVisible={isModalVisible}
          onClose={closePopup}
          onConfirm={confirmPayment}
          popupData={popupData}
          handlePopupChange={handlePopupChange}
        />
      )}
    </div>
  );
}

export default AddUserNextPage;