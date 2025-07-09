import React, { useState } from "react";
import { Col, DatePicker, Row, Button, Modal, Table, Space, Input, Dropdown, Menu } from "antd";
import { DownloadOutlined, FileExcelOutlined, FileTextOutlined } from "@ant-design/icons";
import AttendanceChart from "../components/AttendanceChart";
import "../styles/theme.css";
import * as XLSX from 'xlsx';

const { Search } = Input;

const dataRecords = [
  {
    key: "1",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "21-06-24 6:00 PM",
    status: "Present",
    action: "Mark as Present",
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
  {
    key: "5",
    userid: "G-0025",
    name: "Sarah",
    membership: "Premium",
    attendancedatetime: "24-06-24 7:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "6",
    userid: "G-0026",
    name: "Mike",
    membership: "Silver",
    attendancedatetime: "25-06-24 6:15 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
];

function Attendance() {
  const [fromDate, setFromDate] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [chartKey, setChartKey] = useState(0);
  const [searchText, setSearchText] = useState("");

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

  // Filter data based on search text
  const filteredData = dataRecords.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchText.toLowerCase())
    )
  );

  // Handle attendance status toggle
  const handleStatusToggle = (record) => {
    // This would normally update the backend
    console.log(`Toggling status for ${record.name}`);
  };

  // Function to convert data to CSV format
  const exportToCSV = () => {
    const currentDate = new Date().toLocaleDateString();
    const headers = ['User ID', 'Name', 'Membership', 'Attendance Date & Time', 'Status'];
    
    // Create CSV content
    const csvContent = [
      // Header row
      headers.join(','),
      // Data rows
      ...filteredData
        .sort((a, b) => parseCustomDate(b.attendancedatetime) - parseCustomDate(a.attendancedatetime))
        .map(record => [
          record.userid,
          record.name,
          record.membership,
          record.attendancedatetime,
          record.status
        ].join(','))
    ].join('\n');

    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `attendance_report_${currentDate.replace(/\//g, '-')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Function to convert data to XLSX format
  const exportToXLSX = () => {
    const currentDate = new Date().toLocaleDateString();
    
    // Prepare data for XLSX
    const worksheetData = [
      // Header row
      ['User ID', 'Name', 'Membership', 'Attendance Date & Time', 'Status'],
      // Data rows
      ...filteredData
        .sort((a, b) => parseCustomDate(b.attendancedatetime) - parseCustomDate(a.attendancedatetime))
        .map(record => [
          record.userid,
          record.name,
          record.membership,
          record.attendancedatetime,
          record.status
        ])
    ];

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Add summary data
    const presentCount = filteredData.filter(r => r.status === 'Present').length;
    const absentCount = filteredData.filter(r => r.status === 'Absent').length;
    const attendanceRate = Math.round((presentCount / filteredData.length) * 100);
    
    // Add summary at the bottom
    const summaryStartRow = worksheetData.length + 2;
    XLSX.utils.sheet_add_aoa(ws, [
      ['Summary Statistics'],
      ['Total Records', filteredData.length],
      ['Present', presentCount],
      ['Absent', absentCount],
      ['Attendance Rate', `${attendanceRate}%`],
      ['Report Generated', currentDate]
    ], { origin: `A${summaryStartRow}` });

    // Set column widths
    ws['!cols'] = [
      { wch: 10 }, // User ID
      { wch: 15 }, // Name
      { wch: 12 }, // Membership
      { wch: 20 }, // Attendance Date & Time
      { wch: 10 }  // Status
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance Report');

    // Download file
    XLSX.writeFile(wb, `attendance_report_${currentDate.replace(/\//g, '-')}.xlsx`);
  };

  // Columns with sorting functionality
  const columns = [
    {
      title: "User ID",
      dataIndex: "userid",
      key: "userid",
      sorter: (a, b) => a.userid.localeCompare(b.userid),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Membership",
      dataIndex: "membership",
      key: "membership",
      sorter: (a, b) => a.membership.localeCompare(b.membership),
      filters: [
        { text: 'Basic', value: 'Basic' },
        { text: 'Premium', value: 'Premium' },
        { text: 'Silver', value: 'Silver' },
      ],
      onFilter: (value, record) => record.membership === value,
    },
    {
      title: "Attendance Date and Time",
      dataIndex: "attendancedatetime",
      key: "attendancedatetime",
      sorter: (a, b) => {
        const dateA = parseCustomDate(a.attendancedatetime);
        const dateB = parseCustomDate(b.attendancedatetime);
        return dateA - dateB;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      sorter: (a, b) => a.status.localeCompare(b.status),
      filters: [
        { text: 'Present', value: 'Present' },
        { text: 'Absent', value: 'Absent' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => (
        <span
          style={{
            color: status === "Present" ? "#52c41a" : "#f5222d",
            fontWeight: "bold",
          }}
        >
          {status}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type={record.status === "Present" ? "primary" : "default"}
            size="small"
            onClick={() => handleStatusToggle(record)}
            style={{
              backgroundColor: record.status === "Present" ? "#52c41a" : "#f5222d",
              borderColor: record.status === "Present" ? "#52c41a" : "#f5222d",
              color: "white",
            }}
          >
            {record.action}
          </Button>
        </Space>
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

  const handleSearch = (value) => {
    setSearchText(value);
  };

  // Export dropdown menu
  const exportMenu = (
    <Menu>
      <Menu.Item key="csv" icon={<FileTextOutlined />} onClick={exportToCSV}>
        Export as CSV
      </Menu.Item>
      <Menu.Item key="xlsx" icon={<FileExcelOutlined />} onClick={exportToXLSX}>
        Export as XLSX
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="attendance-container">
      <Row gutter={1}>
        <Col span={9} className="search-bar-container">
          <h1 className="search-title">Search:</h1>
          <Search
            placeholder="Search attendance records..."
            allowClear
            size="large"
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: '50%' }}
          />
        </Col>
        <Col span={9}>
          <div className="date-picker" style={{ marginTop: '12px' }}>
            <label style={{ marginRight: '10px' }}>Filter by Date: </label>
            <DatePicker
              selected={fromDate}
              onChange={handleFromDate}
              placeholder="Select date"
              style={{ width: '50%' }}
            />
          </div>
        </Col>
        <Col span={4} style={{ marginTop: '20px', textAlign: 'right' }}>
          <Button 
            type="primary" 
            onClick={handleShowModal}
            style={{ marginRight: '10px' }}
          >
            Attendance Report
          </Button>
        </Col>
      </Row>
      
      <Row gutter={1}>
        <Col span={23} style={{ marginTop: '20px' }}>
          <Table
            className="attendance-data-table"
            columns={columns}
            dataSource={filteredData}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} attendance records`,
            }}
            scroll={{ x: true }}
            size="middle"
            bordered
          />
        </Col>
      </Row>

      {/* Modal with animated chart and export functionality */}
      <Modal
        title="Attendance Report"
        visible={isModalVisible}
        onCancel={handleHideModal}
        footer={[
          <Dropdown key="export" overlay={exportMenu} trigger={['click']}>
            <Button 
              type="primary" 
              icon={<DownloadOutlined />}
            >
              Export Report
            </Button>
          </Dropdown>,
          <Button key="close" onClick={handleHideModal}>
            Close
          </Button>
        ]}
        width={800}
      >
        <AttendanceChart key={chartKey} />
      </Modal>
    </div>
  );
}

export default Attendance;