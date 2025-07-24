import { Col, Row, DatePicker, Button, Table, Space, Input, Tag, Modal, Select } from "antd";
import "../styles/theme.css";
import React, { useEffect, useState } from "react";
import { message } from "antd";
import {
  FileExcelOutlined,
  FileTextOutlined,
  DownloadOutlined,
} from "@ant-design/icons";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import dayjs from 'dayjs';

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
const { RangePicker } = DatePicker;
const { Option } = Select;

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
    status: "Due",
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
    status: "Completed",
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
    status: "In Processing",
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
    status: "Completed",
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
    status: "Due",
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
    status: "Completed",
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
    status: "Due",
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
  const [isExportModalVisible, setIsExportModalVisible] = useState(false);
  const [chartKey, setChartKey] = useState(0);
  const [selectedTransactionLimit, setSelectedTransactionLimit] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [exportTimeRange, setExportTimeRange] = useState('today');
  const [customDateRange, setCustomDateRange] = useState([null, null]);

  // Filter data based on search text
  const filteredData = data.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchText.toLowerCase())
    )
  );

  // Filter data based on date range for export
  const getFilteredDataByDate = () => {
    const today = new Date();
    let startDate, endDate;

    switch (exportTimeRange) {
      case 'today':
        startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
        break;
      case 'last15days':
        startDate = new Date(today.getTime() - (15 * 24 * 60 * 60 * 1000));
        endDate = today;
        break;
      case 'custom':
        if (customDateRange[0] && customDateRange[1]) {
          startDate = customDateRange[0].toDate();
          endDate = customDateRange[1].toDate();
        } else {
          return filteredData; // Return all data if no custom range selected
        }
        break;
      default:
        return filteredData;
    }

    return filteredData.filter(record => {
      const recordDate = parseDate(record.date);
      return recordDate >= startDate && recordDate <= endDate;
    });
  };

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
        <span style={{ color: amount > 0 ? '#ff4d4f' : '#52c41a' }}>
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
        { text: 'Completed', value: 'Completed' },
        { text: 'Due', value: 'Due' },
        { text: 'In Processing', value: 'In Processing' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => (
        <Tag color={status === 'Completed' ? 'green' : status === 'Due' ? 'red' : 
              'orange'}>
          {status}
        </Tag>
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

  const handleShowExportModal = () => {
    setIsExportModalVisible(true);
  };

  const handleHideExportModal = () => {
    setIsExportModalVisible(false);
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

  // Function to export to CSV with date filtering
  const exportToCSV = () => {
    try {
      const dateFilteredData = getFilteredDataByDate();
      const currentDate = new Date().toLocaleDateString();
      
      // Calculate summary statistics
      const totalTransactions = dateFilteredData.length;
      const completedTransactions = dateFilteredData.filter(r => r.status === 'Completed').length;
      const dueTransactions = dateFilteredData.filter(r => r.status === 'Due').length;
      const processingTransactions = dateFilteredData.filter(r => r.status === 'In Processing').length;
      const totalAmount = dateFilteredData.reduce((sum, r) => sum + r.totalamount, 0);
      const totalPaid = dateFilteredData.reduce((sum, r) => sum + r.paidamount, 0);
      const totalDue = dateFilteredData.reduce((sum, r) => sum + r.due, 0);

      // Sort data by date (newest first)
      const sortedData = [...dateFilteredData].sort((a, b) => parseDate(b.date) - parseDate(a.date));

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

      // Add summary rows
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

      const finalData = [...exportData, ...summaryData];
      const ws = XLSX.utils.json_to_sheet(finalData);
      const csv = XLSX.utils.sheet_to_csv(ws);
      
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        link.setAttribute('download', `PaymentReport_${exportTimeRange}_${timestamp}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast.success("CSV file downloaded successfully!", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      }
      setIsExportModalVisible(false);
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      toast.error("Error exporting to CSV. Please try again.", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    }
  };

  // Enhanced XLSX export with detailed report format
  const exportToXLSX = () => {
    try {
      const dateFilteredData = getFilteredDataByDate();
      const currentDate = new Date();
      
      // Determine date range text for report
      let dateRangeText = '';
      switch (exportTimeRange) {
        case 'today':
          dateRangeText = `Today (${currentDate.toLocaleDateString()})`;
          break;
        case 'last15days':
          const startDate = new Date(currentDate.getTime() - (15 * 24 * 60 * 60 * 1000));
          dateRangeText = `Last 15 Days (${startDate.toLocaleDateString()} - ${currentDate.toLocaleDateString()})`;
          break;
        case 'custom':
          if (customDateRange[0] && customDateRange[1]) {
            dateRangeText = `Custom Range (${customDateRange[0].format('DD/MM/YYYY')} - ${customDateRange[1].format('DD/MM/YYYY')})`;
          } else {
            dateRangeText = 'All Records';
          }
          break;
        default:
          dateRangeText = 'All Records';
      }

      // Create workbook and worksheet
      const wb = XLSX.utils.book_new();
      
      // Create detailed payment report
      const worksheetData = [];
      
      // Title and header information
      worksheetData.push(['PAYMENT REPORT']);
      worksheetData.push(['Generated On:', currentDate.toLocaleDateString()]);
      worksheetData.push(['Date Range:', dateRangeText]);
      worksheetData.push(['Total Records:', dateFilteredData.length]);
      worksheetData.push([]); // Empty row
      
      // Summary statistics
      const totalAmount = dateFilteredData.reduce((sum, r) => sum + r.totalamount, 0);
      const totalPaid = dateFilteredData.reduce((sum, r) => sum + r.paidamount, 0);
      const totalDue = dateFilteredData.reduce((sum, r) => sum + r.due, 0);
      const completedTransactions = dateFilteredData.filter(r => r.status === 'Completed').length;
      const dueTransactions = dateFilteredData.filter(r => r.status === 'Due').length;
      const processingTransactions = dateFilteredData.filter(r => r.status === 'In Processing').length;
      
      worksheetData.push(['SUMMARY STATISTICS']);
      worksheetData.push(['Completed Transactions:', completedTransactions]);
      worksheetData.push(['Due Transactions:', dueTransactions]);
      worksheetData.push(['Processing Transactions:', processingTransactions]);
      worksheetData.push(['Total Amount:', `₹${totalAmount.toLocaleString()}`]);
      worksheetData.push(['Total Paid:', `₹${totalPaid.toLocaleString()}`]);
      worksheetData.push(['Total Due:', `₹${totalDue.toLocaleString()}`]);
      worksheetData.push([]); // Empty row
      
      // Data table headers
      const headers = [
        'S.No', 'Date', 'Name of Payee', 'Particulars', 'Transaction ID',
        'Membership Amount', 'Discount Amount', 'Tax', 'Total Amount',
        'Paid Amount', 'Due', 'Status'
      ];
      worksheetData.push(headers);
      
      // Sort data by date (newest first)
      const sortedData = [...dateFilteredData].sort((a, b) => parseDate(b.date) - parseDate(a.date));
      
      // Add data rows
      sortedData.forEach((record, index) => {
        worksheetData.push([
          index + 1,
          record.date,
          record.nameofpayee,
          record.particulars,
          record.transactionid,
          `₹${record.membershipamount.toLocaleString()}`,
          `₹${record.discountamount.toLocaleString()}`,
          `₹${record.tax.toLocaleString()}`,
          `₹${record.totalamount.toLocaleString()}`,
          `₹${record.paidamount.toLocaleString()}`,
          `₹${record.due.toLocaleString()}`,
          record.status
        ]);
      });
      
      // Add totals row
      worksheetData.push([]);
      worksheetData.push([
        '', 'TOTALS', '', '', '',
        `₹${dateFilteredData.reduce((sum, r) => sum + r.membershipamount, 0).toLocaleString()}`,
        `₹${dateFilteredData.reduce((sum, r) => sum + r.discountamount, 0).toLocaleString()}`,
        `₹${dateFilteredData.reduce((sum, r) => sum + r.tax, 0).toLocaleString()}`,
        `₹${totalAmount.toLocaleString()}`,
        `₹${totalPaid.toLocaleString()}`,
        `₹${totalDue.toLocaleString()}`,
        ''
      ]);
      
      // Create worksheet
      const ws = XLSX.utils.aoa_to_sheet(worksheetData);
      
      // Set column widths
      const colWidths = [
        { wch: 6 },  // S.No
        { wch: 12 }, // Date
        { wch: 18 }, // Name
        { wch: 15 }, // Particulars
        { wch: 15 }, // Transaction ID
        { wch: 18 }, // Membership Amount
        { wch: 16 }, // Discount Amount
        { wch: 10 }, // Tax
        { wch: 15 }, // Total Amount
        { wch: 15 }, // Paid Amount
        { wch: 12 }, // Due
        { wch: 15 }, // Status
      ];
      ws['!cols'] = colWidths;
      
      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(wb, ws, 'Payment Report');
      
      // Download file
      const timestamp = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${currentDate.getDate().toString().padStart(2, '0')}`;
      const fileName = `PaymentReport_${exportTimeRange}_${timestamp}.xlsx`;
      XLSX.writeFile(wb, fileName);
      
      toast.success("Excel file downloaded successfully!", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      setIsExportModalVisible(false);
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
      <Row gutter={1} style={{backgroundColor:"white", borderRadius: "15px", width:"95%"}} className="payment-chart-row">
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
            <label style={{ display: 'block', marginBottom: '5px',color:"black" }}>From Date:</label>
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
            <label style={{ display: 'block', marginBottom: '5px',color:"black" }}>To Date:</label>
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
              onClick={handleShowExportModal}
              icon={<DownloadOutlined />}
              style={{ backgroundColor: '#2E5077', borderColor: '#2E5077' }}
            >
              Export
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

      {/* Export Options Modal */}
      <Modal
        title="Export Payment Report"
        visible={isExportModalVisible}
        onCancel={handleHideExportModal}
        footer={[
          <Button key="xlsx" icon={<FileExcelOutlined />} type="primary" onClick={exportToXLSX}>
            Export to Excel
          </Button>,
          <Button key="csv" icon={<FileTextOutlined />} type="primary" onClick={exportToCSV}>
            Export to CSV
          </Button>,
          <Button key="cancel" onClick={handleHideExportModal}>
            Cancel
          </Button>,
        ]}
        width={600}
      >
        <div>
          <h3>Select Date Range for Export:</h3>
          <Select
            defaultValue="today"
            style={{ width: '100%',border:"black 1px solid",borderRadius:"5px" }}
            onChange={(value) => setExportTimeRange(value)}
          >
            <Option value="today">Today</Option>
            <Option value="last15days">Last 15 Days</Option>
            <Option value="custom">Custom Range</Option>
          </Select>
          {exportTimeRange === 'custom' && (
            <RangePicker
              style={{ width: '100%', marginTop: '10px' }}
              onChange={(dates) => setCustomDateRange(dates)}
              format="DD/MM/YYYY"
              placeholder={['Start Date', 'End Date']}
            />
          )}
        </div>
      </Modal>
    </div>
  );
}
export default PaymentReport1;