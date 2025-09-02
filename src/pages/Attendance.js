import React, { useState } from "react";
import { Col, DatePicker, Row, Button, Table, Space, Input, Tag } from "antd";
import { useNavigate } from "react-router-dom";
import "../styles/theme.css";

const { Search } = Input;

const dataRecords = [
  {
    key: "1",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "21-06-24 6:00 PM",
    status: "Present",
    action: "Mark as Absent",
  },
  {
    key: "2",
    userid: "G-0022",
    name: "Jack",
    membership: "Basic",
    attendancedatetime: "22-06-24 7:00 PM",
    status: "Absent",
    action: "Mark as Present",
  },
  {
    key: "3",
    userid: "G-0023",
    name: "Alice",
    membership: "Premium",
    attendancedatetime: "20-06-24 5:30 PM",
    status: "Present",
    action: "Mark as Absent",
  },
  {
    key: "4",
    userid: "G-0024",
    name: "Bob",
    membership: "Basic",
    attendancedatetime: "23-06-24 8:00 PM",
    status: "Absent",
    action: "Mark as Present",
  },
  {
    key: "5",
    userid: "G-0025",
    name: "Sarah",
    membership: "Premium",
    attendancedatetime: "24-06-24 7:30 PM",
    status: "Present",
    action: "Mark as Absent",
  },
  {
    key: "6",
    userid: "G-0026",
    name: "Mike",
    membership: "Silver",
    attendancedatetime: "25-06-24 6:15 PM",
    status: "Absent",
    action: "Mark as Present",
  },
];

function Attendance() {
  const navigate = useNavigate();
  const [fromDate, setFromDate] = useState(null);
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
    console.log(`Toggling status for ${record.name}`);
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
        <Tag color={status === 'Present' ? 'green' :'red' }>
          {status}
        </Tag>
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
              backgroundColor: record.status === "Absent" ? "#52c41a" : "#f5222d",
              borderColor: record.status === "Absent" ? "#52c41a" : "#f5222d",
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

  const handleNavigateToReport = () => {
    navigate('/attendance-report'); // Navigate to the new AttendanceReport page
  };

  const handleSearch = (value) => {
    setSearchText(value);
  };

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
            <label style={{ marginRight: '10px', color: "black" }}>Filter by Date: </label>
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
            onClick={handleNavigateToReport}
            style={{ marginRight: '10px', color: "white", backgroundColor: "#2E5077" }}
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
    </div>
  );
}

export default Attendance;