import { Col, Row, DatePicker, Button, Modal, Table } from "antd";
import "../styles/theme.css";
import React, { useEffect, useState } from "react";
import { Space, Dropdown, message } from "antd";
import {
  DownloadOutlined,
  PrinterOutlined,
  DownOutlined,
} from "@ant-design/icons";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import autoTable from "jspdf-autotable";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import faker from "faker";
import PaymentAreaChart from "./PaymentAreaChart";
import { toast } from "react-toastify";
import { getAllPayments } from "../services/PaymentService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const options = {
  responsive: true,
  tension: 0.3,
};

const labels = ["January", "February", "March", "April", "May", "June", "July"];

export const dataset = {
  labels,
  datasets: [
    {
      label: "Dataset 1",
      data: labels.map(() => faker.datatype.number({ min: 0, max: 500 })),
      borderColor: "rgb(255, 99, 132)",
      backgroundColor: "rgba(255, 0, 0)",
      fill: {
        target: "origin",
        above: "rgba(255, 0, 0, 0.3)",
      },
    },
    {
      label: "Dataset 2",
      data: labels.map(() => faker.datatype.number({ min: 0, max: 500 })),
      borderColor: "rgb(53, 162, 235)",
      backgroundColor: "rgba(53, 162, 235, 0.3)",
      fill: "origin",
    },
  ],
};

const data = [
  {
    key: "1",
    date: "23-07-2024",
    nameofpayee: "John Brown",
    particulars: "Basic-1 Month",
    transactionid: "GYM-0125-MEM",
    membershipamount: 2000,
    discountamount: 100,
    tax: 20,
    totalamount: 1920,
    paidamount: 1500,
    due: 420,
    status: "due",
  },
  {
    key: "2",
    date: "24-07-2024",
    nameofpayee: "John Blue",
    particulars: "Basic-1 Month",
    transactionid: "GYM-0130-MEM",
    membershipamount: 2000,
    discountamount: 100,
    tax: 20,
    totalamount: 1920,
    paidamount: 1920,
    due: 0,
    status: "completed",
  },
  {
    key: "3",
    date: "25-07-2024",
    nameofpayee: "John White",
    particulars: "Basic-3 Months",
    transactionid: "GYM-0135-MEM",
    membershipamount: 3000,
    discountamount: 100,
    tax: 20,
    totalamount: 2920,
    paidamount: 2920,
    due: 0,
    status: "in processing",
  },
  {
    key: "4",
    date: "26-07-2024",
    nameofpayee: "Jane Smith",
    particulars: "Premium-1 Month",
    transactionid: "GYM-0140-MEM",
    membershipamount: 3500,
    discountamount: 200,
    tax: 35,
    totalamount: 3335,
    paidamount: 3335,
    due: 0,
    status: "completed",
  },
  {
    key: "5",
    date: "27-07-2024",
    nameofpayee: "Mike Johnson",
    particulars: "Basic-6 Months",
    transactionid: "GYM-0145-MEM",
    membershipamount: 10000,
    discountamount: 500,
    tax: 100,
    totalamount: 9600,
    paidamount: 5000,
    due: 4600,
    status: "due",
  },
];

// Function to parse date from DD-MM-YYYY format
const parseDate = (dateString) => {
  const [day, month, year] = dateString.split('-');
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
};

function PaymentReport1() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [size, setSize] = useState("large");
  const [paymentRecords, setPaymentRecords] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [chartKey, setChartKey] = useState(0);
  const [selectedTransactionLimit, setSelectedTransactionLimit] = useState("All");

  // Enhanced columns with sorting and filtering
  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => parseDate(a.date) - parseDate(b.date),
      defaultSortOrder: 'descend',
    },
    {
      title: "Name Of Payee",
      dataIndex: "nameofpayee",
      key: "nameofpayee",
      sorter: (a, b) => a.nameofpayee.localeCompare(b.nameofpayee),
    },
    {
      title: "Particulars",
      dataIndex: "particulars",
      key: "particulars",
      sorter: (a, b) => a.particulars.localeCompare(b.particulars),
      filters: [
        { text: 'Basic-1 Month', value: 'Basic-1 Month' },
        { text: 'Basic-3 Months', value: 'Basic-3 Months' },
        { text: 'Basic-6 Months', value: 'Basic-6 Months' },
        { text: 'Premium-1 Month', value: 'Premium-1 Month' },
      ],
      onFilter: (value, record) => record.particulars.includes(value),
    },
    {
      title: "Transaction ID",
      dataIndex: "transactionid",
      key: "transactionid",
      sorter: (a, b) => a.transactionid.localeCompare(b.transactionid),
    },
    {
      title: "Membership Amount(Rs)",
      dataIndex: "membershipamount",
      key: "membershipamount",
      sorter: (a, b) => a.membershipamount - b.membershipamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Discount Amount(Rs)",
      dataIndex: "discountamount",
      key: "discountamount",
      sorter: (a, b) => a.discountamount - b.discountamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Tax(Rs)",
      dataIndex: "tax",
      key: "tax",
      sorter: (a, b) => a.tax - b.tax,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Total Amount(Rs)",
      dataIndex: "totalamount",
      key: "totalamount",
      sorter: (a, b) => a.totalamount - b.totalamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Paid Amount(Rs)",
      dataIndex: "paidamount",
      key: "paidamount",
      sorter: (a, b) => a.paidamount - b.paidamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Due",
      dataIndex: "due",
      key: "due",
      sorter: (a, b) => a.due - b.due,
      render: (amount) => (
        <span style={{ color: amount > 0 ? '#ff4d4f' : '#52c41a', fontWeight: 'bold' }}>
          ₹{amount.toLocaleString()}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      sorter: (a, b) => a.status.localeCompare(b.status),
      filters: [
        { text: 'Completed', value: 'completed' },
        { text: 'Due', value: 'due' },
        { text: 'In Processing', value: 'in processing' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => (
        <span
          style={{
            color: 
              status === 'completed' ? '#52c41a' : 
              status === 'due' ? '#ff4d4f' : 
              '#faad14',
            fontWeight: 'bold',
            textTransform: 'capitalize',
          }}
        >
          {status}
        </span>
      ),
    },
  ];

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const resp = await getAllPayments();
      console.log("getAllPayment data", resp.data);
      setPaymentRecords(resp.data);
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
  };

  const handleFromDate = (value) => {
    console.log("FromDate: ", value);
    setFromDate(value);
  };

  const handleToDate = (value) => {
    console.log("ToDate: ", value);
    setToDate(value);
  };

  const handleMenuClick = (e) => {
    setSelectedTransactionLimit(e.key === 'all' ? 'All' : e.key);
    message.info("Selected " + (e.key === 'all' ? 'All' : e.key) + " Transactions to display.");
    console.log("Selected Transactions: ", e);
  };

  const items = [
    {
      label: "All Transactions",
      key: "all",
    },
    {
      label: "5 Transactions",
      key: "5",
    },
    {
      label: "10 Transactions",
      key: "10",
    },
    {
      label: "25 Transactions",
      key: "25",
    },
    {
      label: "50 Transactions",
      key: "50",
    },
  ];

  const menuProps = {
    items,
    onClick: handleMenuClick,
  };

  const handleShowModal = () => {
    setChartKey((prevKey) => prevKey + 1);
    setIsModalVisible(true);
  };

  const handleHideModal = () => {
    setIsModalVisible(false);
  };

  const generatePDF = async () => {
    toast.success("Downloading your Payment Report. Please wait a moment...", {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
    const input = document.getElementById("pdfContent");
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const printDate = `${year}-${month}-${day}`;

    pdf.save("PaymentReport_" + printDate + ".pdf");
  };

  const printPaymentReport = () => {
    const printWindow = window.open('', '_blank');
    const currentDate = new Date().toLocaleDateString();
    
    // Calculate summary statistics
    const totalTransactions = data.length;
    const completedTransactions = data.filter(r => r.status === 'completed').length;
    const dueTransactions = data.filter(r => r.status === 'due').length;
    const processingTransactions = data.filter(r => r.status === 'in processing').length;
    const totalAmount = data.reduce((sum, r) => sum + r.totalamount, 0);
    const totalPaid = data.reduce((sum, r) => sum + r.paidamount, 0);
    const totalDue = data.reduce((sum, r) => sum + r.due, 0);
    
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Report</title>
        <style>
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
          body { 
            font-family: Arial, sans-serif; 
            margin: 20px; 
            color: #333;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #333;
            padding-bottom: 10px;
          }
          .report-info {
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
          }
          table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-top: 20px;
            font-size: 10px;
          }
          th, td { 
            border: 1px solid #ddd; 
            padding: 6px; 
            text-align: left; 
          }
          th { 
            background-color: #f8f9fa; 
            font-weight: bold;
            color: #333;
          }
          .completed { 
            color: #28a745; 
            font-weight: bold; 
          }
          .due { 
            color: #dc3545; 
            font-weight: bold; 
          }
          .processing { 
            color: #ffc107; 
            font-weight: bold; 
          }
          .summary {
            margin-top: 20px;
            padding: 15px;
            background-color: #f8f9fa;
            border-left: 4px solid #007bff;
          }
          .summary-stats {
            display: flex;
            justify-content: space-around;
            margin-top: 10px;
            flex-wrap: wrap;
          }
          .stat-item {
            text-align: center;
            margin: 5px;
          }
          .stat-number {
            font-size: 18px;
            font-weight: bold;
            color: #007bff;
          }
          .amount-positive { color: #28a745; }
          .amount-negative { color: #dc3545; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Payment Report</h1>
          <p>Comprehensive Payment Analysis</p>
        </div>
        
        <div class="report-info">
          <div><strong>Report Generated:</strong> ${currentDate}</div>
          <div><strong>Total Records:</strong> ${totalTransactions}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Payee</th>
              <th>Particulars</th>
              <th>Transaction ID</th>
              <th>Membership(₹)</th>
              <th>Discount(₹)</th>
              <th>Tax(₹)</th>
              <th>Total(₹)</th>
              <th>Paid(₹)</th>
              <th>Due(₹)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${data
              .sort((a, b) => parseDate(b.date) - parseDate(a.date))
              .map(record => `
              <tr>
                <td>${record.date}</td>
                <td>${record.nameofpayee}</td>
                <td>${record.particulars}</td>
                <td>${record.transactionid}</td>
                <td>₹${record.membershipamount.toLocaleString()}</td>
                <td>₹${record.discountamount.toLocaleString()}</td>
                <td>₹${record.tax.toLocaleString()}</td>
                <td>₹${record.totalamount.toLocaleString()}</td>
                <td>₹${record.paidamount.toLocaleString()}</td>
                <td class="${record.due > 0 ? 'amount-negative' : 'amount-positive'}">₹${record.due.toLocaleString()}</td>
                <td class="${record.status.replace(' ', '')}">${record.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="summary">
          <h3>Summary Statistics</h3>
          <div class="summary-stats">
            <div class="stat-item">
              <div class="stat-number">${totalTransactions}</div>
              <div>Total Transactions</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${completedTransactions}</div>
              <div>Completed</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${dueTransactions}</div>
              <div>Due</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${processingTransactions}</div>
              <div>Processing</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">₹${totalAmount.toLocaleString()}</div>
              <div>Total Amount</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">₹${totalPaid.toLocaleString()}</div>
              <div>Total Paid</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">₹${totalDue.toLocaleString()}</div>
              <div>Total Due</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  return (
    <div className="paymentreport-block">
      {/* Chart Section */}
      <Row gutter={1} className="payment-chart-row">
        <Col className="gutter-row" span={2}>
          &nbsp; <span className="payment-chart-heading">Payment Chart</span>
        </Col>
        <Col className="gutter-row" span={18}>
          <PaymentAreaChart />
        </Col>
        <Col className="gutter-row" span={4}>
          <Button onClick={handleShowModal}>Payment Report</Button>
        </Col>
      </Row>

      {/* Filter Section */}
      <Row gutter={1} className="payment-filter-row">
        <Col className="gutter-row" span={3}>
          {/* <Dropdown menu={menuProps} className="payment-btn-color">
            <Button>
              <Space>
                {selectedTransactionLimit} Transactions
                <DownOutlined />
              </Space>
            </Button>
          </Dropdown> */}
        </Col>
        <Col className="gutter-row" span={5}>
          <div className="date-picker">
            <label>From Date: </label>
            <DatePicker
              selected={fromDate}
              onChange={handleFromDate}
              dateFormat="MMMM d, yyyy"
            />
          </div>
        </Col>
        <Col className="gutter-row" span={4}>
          <div className="date-picker">
            <label>To Date: </label>
            <DatePicker
              selected={toDate}
              onChange={handleToDate}
              dateFormat="MMMM d, yyyy"
            />
          </div>
        </Col>
        <Col className="gutter-row" span={4}>
          <Button
            type="primary"
            shape="round"
            className="payment-btn-color"
            size={size}
            onClick={generatePDF}
          >
            Download {<DownloadOutlined />}
          </Button>
        </Col>
        <Col className="gutter-row" span={4}>
          <Button
            type="primary"
            shape="round"
            className="payment-btn-color"
            size={size}
            onClick={printPaymentReport}
          >
            Print Report
            {<PrinterOutlined />}
          </Button>
        </Col>
      </Row>

      {/* Table Section */}
      <Row gutter={1}>
        {/* <Col className="gutter-row" span={1}></Col> */}
        <Col className="payment-gutter-row" span={23}>
          {/* <Table
            className="user-data-table"
            // columns={columns}
            // dataSource={data}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
            }}
          /> */}
          <Table
            id="pdfContent"
            className="paymentreport-table-block"
            columns={columns}
            dataSource={data}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
            }}
          />
        </Col>
        <Col className="gutter-row" span={1}></Col>
      </Row>

      {/* Modal with Chart */}
      <Modal
        title="Payment Report"
        visible={isModalVisible}
        onCancel={handleHideModal}
        footer={[
          <Button 
            key="download" 
            type="primary" 
            icon={<DownloadOutlined />} 
            onClick={generatePDF}
          >
            Download PDF
          </Button>,
          <Button 
            key="print" 
            type="primary" 
            icon={<PrinterOutlined />} 
            onClick={printPaymentReport}
          >
            Print Report
          </Button>,
          <Button key="close" onClick={handleHideModal}>
            Close
          </Button>
        ]}
        width={800}
      >
        <PaymentAreaChart key={chartKey} />
      </Modal>
    </div>
  );
}

export default PaymentReport1;