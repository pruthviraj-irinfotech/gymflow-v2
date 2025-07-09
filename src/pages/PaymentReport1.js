import { Col, Row, DatePicker, Button, Table, Space, Input } from "antd";
import "../styles/theme.css";
import React, { useEffect, useState } from "react";
import { message } from "antd";
import {
  FileExcelOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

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

const { Search } = Input;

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
  {
    key: "6",
    date: "28-07-2024",
    nameofpayee: "Sarah Wilson",
    particulars: "Premium-3 Months",
    transactionid: "GYM-0150-MEM",
    membershipamount: 9000,
    discountamount: 450,
    tax: 90,
    totalamount: 8640,
    paidamount: 8640,
    due: 0,
    status: "completed",
  },
  {
    key: "7",
    date: "29-07-2024",
    nameofpayee: "Alex Turner",
    particulars: "Basic-1 Month",
    transactionid: "GYM-0155-MEM",
    membershipamount: 2000,
    discountamount: 50,
    tax: 20,
    totalamount: 1970,
    paidamount: 1000,
    due: 970,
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
  const [searchText, setSearchText] = useState("");

  // Filter data based on search text
  const filteredData = data.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchText.toLowerCase())
    )
  );

  // Enhanced columns with sorting and filtering
  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => parseDate(a.date) - parseDate(b.date),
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
        { text: 'Premium-3 Months', value: 'Premium-3 Months' },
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
      title: "Membership Amount",
      dataIndex: "membershipamount",
      key: "membershipamount",
      sorter: (a, b) => a.membershipamount - b.membershipamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Discount Amount",
      dataIndex: "discountamount",
      key: "discountamount",
      sorter: (a, b) => a.discountamount - b.discountamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Tax",
      dataIndex: "tax",
      key: "tax",
      sorter: (a, b) => a.tax - b.tax,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Total Amount",
      dataIndex: "totalamount",
      key: "totalamount",
      sorter: (a, b) => a.totalamount - b.totalamount,
      render: (amount) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Paid Amount",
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

  const handleSearch = (value) => {
    setSearchText(value);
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

  // Function to prepare data for export
  const prepareDataForExport = () => {
    const currentDate = new Date().toLocaleDateString();
    
    // Calculate summary statistics
    const totalTransactions = filteredData.length;
    const completedTransactions = filteredData.filter(r => r.status === 'completed').length;
    const dueTransactions = filteredData.filter(r => r.status === 'due').length;
    const processingTransactions = filteredData.filter(r => r.status === 'in processing').length;
    const totalAmount = filteredData.reduce((sum, r) => sum + r.totalamount, 0);
    const totalPaid = filteredData.reduce((sum, r) => sum + r.paidamount, 0);
    const totalDue = filteredData.reduce((sum, r) => sum + r.due, 0);

    // Sort data by date (newest first)
    const sortedData = [...filteredData].sort((a, b) => parseDate(b.date) - parseDate(a.date));

    // Prepare export data
    const exportData = sortedData.map(record => ({
      Date: record.date,
      "Name of Payee": record.nameofpayee,
      Particulars: record.particulars,
      "Transaction ID": record.transactionid,
      "Membership Amount": record.membershipamount,
      "Discount Amount": record.discountamount,
      Tax: record.tax,
      "Total Amount": record.totalamount,
      "Paid Amount": record.paidamount,
      Due: record.due,
      Status: record.status
    }));

    // Add summary row
    const summaryData = [
      {},
      { Date: "SUMMARY STATISTICS", "Name of Payee": "", Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Report Generated", "Name of Payee": currentDate, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Total Transactions", "Name of Payee": totalTransactions, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Completed Transactions", "Name of Payee": completedTransactions, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Due Transactions", "Name of Payee": dueTransactions, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Processing Transactions", "Name of Payee": processingTransactions, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Total Amount", "Name of Payee": `₹${totalAmount.toLocaleString()}`, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Total Paid", "Name of Payee": `₹${totalPaid.toLocaleString()}`, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
      { Date: "Total Due", "Name of Payee": `₹${totalDue.toLocaleString()}`, Particulars: "", "Transaction ID": "", "Membership Amount": "", "Discount Amount": "", Tax: "", "Total Amount": "", "Paid Amount": "", Due: "", Status: "" },
    ];

    return [...exportData, ...summaryData];
  };

  // Function to export to CSV
  const exportToCSV = () => {
    try {
      const exportData = prepareDataForExport();
      const ws = XLSX.utils.json_to_sheet(exportData);
      const csv = XLSX.utils.sheet_to_csv(ws);
      
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        link.setAttribute('download', `PaymentReport_${timestamp}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast.success("CSV file downloaded successfully!", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      }
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      toast.error("Error exporting to CSV. Please try again.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  // Function to export to XLSX
  const exportToXLSX = () => {
    try {
      const exportData = prepareDataForExport();
      const ws = XLSX.utils.json_to_sheet(exportData);
      
      // Set column widths
      const colWidths = [
        { wch: 12 }, // Date
        { wch: 20 }, // Name of Payee
        { wch: 18 }, // Particulars
        { wch: 16 }, // Transaction ID
        { wch: 18 }, // Membership Amount
        { wch: 16 }, // Discount Amount
        { wch: 10 }, // Tax
        { wch: 15 }, // Total Amount
        { wch: 15 }, // Paid Amount
        { wch: 12 }, // Due
        { wch: 15 }, // Status
      ];
      ws['!cols'] = colWidths;
      
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Payment Report");
      
      const now = new Date();
      const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
      
      XLSX.writeFile(wb, `PaymentReport_${timestamp}.xlsx`);
      
      toast.success("Excel file downloaded successfully!", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    } catch (error) {
      console.error('Error exporting to XLSX:', error);
      toast.error("Error exporting to Excel. Please try again.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  return (
    <div className="payment-report-container">
      {/* Chart Section */}
      <Row gutter={1} style={{backgroundColor:"#c0a7a770", borderRadius: "15px", width:"95%"}} className="payment-chart-row">
        <Col span={22}>
          <div style={{ marginBottom: '20px' }}>
            <h2 className="payment-chart-heading">Payment Chart</h2>
            <PaymentAreaChart />
          </div>
        </Col>
      </Row>

      {/* Search and Filter Section */}
      <Row gutter={1}>
        <Col span={8} className="search-bar-container">
          <h1 className="search-title">Search:</h1>
          <Search
            placeholder="Search payment records..."
            allowClear
            size="large"
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: '50%' }}
          />
        </Col>
        <Col span={5}>
          <div className="date-picker" style={{ marginTop: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>From Date:</label>
            <DatePicker
              selected={fromDate}
              onChange={handleFromDate}
              placeholder="Select from date"
              style={{ width: '50%' }}
            />
          </div>
        </Col>
        <Col span={5}>
          <div className="date-picker" style={{ marginTop: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>To Date:</label>
            <DatePicker
              selected={toDate}
              onChange={handleToDate}
              placeholder="Select to date"
              style={{ width: '50%' }}
            />
          </div>
        </Col>
        <Col span={4} style={{ marginTop: '20px', textAlign: 'right' }}>
          <Space>
            <Button
              type="primary"
              shape="round"
              onClick={exportToCSV}
              icon={<FileTextOutlined />}
              style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            >
              CSV
            </Button>
            <Button
              type="primary"
              shape="round"
              onClick={exportToXLSX}
              icon={<FileExcelOutlined />}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Excel
            </Button>
          </Space>
        </Col>
      </Row>

      {/* Table Section */}
      <Row gutter={1}>
        <Col span={23} style={{ marginTop: '20px' }}>
          <Table
            id="pdfContent"
            className="payment-data-table"
            columns={columns}
            dataSource={filteredData}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} payment records`,
            }}
            scroll={{ x: true }}
            size="middle"
            bordered
          />
        </Col>
      </Row>
    </div>
  );
}

export default PaymentReport1;