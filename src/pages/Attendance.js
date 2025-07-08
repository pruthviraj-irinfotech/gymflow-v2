import React, { useState } from "react";
import { Col, DatePicker, Row, Button, Modal, Table } from "antd";
import { PrinterOutlined } from "@ant-design/icons";
import AttendanceChart from "../components/AttendanceChart";

const dataRecords = [
  {
    key: "1",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "21-06-24 6:00 PM",
    status: "Present",
    action: " Mark as Present",
  },
  {
    key: "2",
    userid: "G-0022",
    name: "Jack",
    membership: "Basic",
    attendancedatetime: "22-06-24 7:00 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
  {
    key: "3",
    userid: "G-0023",
    name: "Alice",
    membership: "Premium",
    attendancedatetime: "20-06-24 5:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "4",
    userid: "G-0024",
    name: "Bob",
    membership: "Basic",
    attendancedatetime: "23-06-24 8:00 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
];

function Attendance() {
  const [fromDate, setFromDate] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [chartKey, setChartKey] = useState(0);
  const [sortedData, setSortedData] = useState(dataRecords);

  // Function to parse date from the custom format (DD-MM-YY H:MM AM/PM)
  const parseCustomDate = (dateString) => {
    const [datePart, timePart, ampm] = dateString.split(' ');
    const [day, month, year] = datePart.split('-');
    const [hour, minute] = timePart.split(':');
    
    let adjustedHour = parseInt(hour);
    if (ampm === 'PM' && adjustedHour !== 12) {
      adjustedHour += 12;
    } else if (ampm === 'AM' && adjustedHour === 12) {
      adjustedHour = 0;
    }
    
    // Assuming year is in 2-digit format and it's 20XX
    const fullYear = 2000 + parseInt(year);
    
    return new Date(fullYear, parseInt(month) - 1, parseInt(day), adjustedHour, parseInt(minute));
  };

  // Columns with sorting functionality
  const columns = [
    {
      title: "User ID",
      dataIndex: "userid",
      sorter: (a, b) => a.userid.localeCompare(b.userid),
    },
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Membership",
      dataIndex: "membership",
      sorter: (a, b) => a.membership.localeCompare(b.membership),
    },
    {
      title: "Attendance Date and Time",
      dataIndex: "attendancedatetime",
      sorter: (a, b) => {
        const dateA = parseCustomDate(a.attendancedatetime);
        const dateB = parseCustomDate(b.attendancedatetime);
        return dateA - dateB;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      sorter: (a, b) => a.status.localeCompare(b.status),
      filters: [
        { text: 'Present', value: 'Present' },
        { text: 'Absent', value: 'Absent' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (_, record) => (
        <Button
          style={{
            backgroundColor: record.status === "Present" ? "green" : "red",
            color: "white",
            border: "none",
          }}
        >
          {record.action}
        </Button>
      ),
    },
  ];

  const handleFromDate = (value) => {
    setFromDate(value);
  };

  const handleShowModal = () => {
    setChartKey((prevKey) => prevKey + 1);
    setIsModalVisible(true);
  };

  const handleHideModal = () => {
    setIsModalVisible(false);
  };

  // Function to print attendance report
  const printAttendanceReport = () => {
    const printWindow = window.open('', '_blank');
    const currentDate = new Date().toLocaleDateString();
    
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Attendance Report</title>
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
            font-size: 12px;
          }
          th, td { 
            border: 1px solid #ddd; 
            padding: 8px; 
            text-align: left; 
          }
          th { 
            background-color: #f8f9fa; 
            font-weight: bold;
            color: #333;
          }
          .present { 
            color: #28a745; 
            font-weight: bold; 
          }
          .absent { 
            color: #dc3545; 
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
          }
          .stat-item {
            text-align: center;
          }
          .stat-number {
            font-size: 24px;
            font-weight: bold;
            color: #007bff;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Attendance Report</h1>
          <p>Comprehensive Attendance Analysis</p>
        </div>
        
        <div class="report-info">
          <div><strong>Report Generated:</strong> ${currentDate}</div>
          <div><strong>Total Records:</strong> ${dataRecords.length}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Membership</th>
              <th>Attendance Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${dataRecords
              .sort((a, b) => parseCustomDate(b.attendancedatetime) - parseCustomDate(a.attendancedatetime))
              .map(record => `
              <tr>
                <td>${record.userid}</td>
                <td>${record.name}</td>
                <td>${record.membership}</td>
                <td>${record.attendancedatetime}</td>
                <td class="${record.status.toLowerCase()}">${record.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="summary">
          <h3>Summary Statistics</h3>
          <div class="summary-stats">
            <div class="stat-item">
              <div class="stat-number">${dataRecords.filter(r => r.status === 'Present').length}</div>
              <div>Present</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${dataRecords.filter(r => r.status === 'Absent').length}</div>
              <div>Absent</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${Math.round((dataRecords.filter(r => r.status === 'Present').length / dataRecords.length) * 100)}%</div>
              <div>Attendance Rate</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  return (
    <>
      <Row className="payment-page-block" gutter={1}>
        <Col className="gutter-row" span={2}></Col>
        <Col className="gutter-row" span={18}>
          <div className="date-picker">
            <label>Date: </label>
            <DatePicker
              selected={fromDate}
              onChange={handleFromDate}
              dateFormat="MMMM d, yyyy"
            />
          </div>
        </Col>
        <Col className="gutter-row" span={4}>
          <Button onClick={handleShowModal}>Attendance Report</Button>
        </Col>
      </Row>
      <br />
      <Row className="payment-page-block" gutter={1}>
        <Col className="gutter-row" span={1}></Col>
        <Col className="gutter-row" span={22}>
          <Table
            className="user-data-table"
            columns={columns}
            dataSource={dataRecords}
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

      {/* Modal with animated chart and print functionality */}
      <Modal
        title="Attendance Report"
        visible={isModalVisible}
        onCancel={handleHideModal}
        footer={[
          <Button 
            key="print" 
            type="primary" 
            icon={<PrinterOutlined />} 
            onClick={printAttendanceReport}
          >
            Print Report
          </Button>,
          <Button key="close" onClick={handleHideModal}>
            Close
          </Button>
        ]}
        style={{ backgroundColor: "red" }}
        className="bg-black"
        width={800}
      >
        <AttendanceChart key={chartKey} />
      </Modal>
    </>
  );
}

export default Attendance;