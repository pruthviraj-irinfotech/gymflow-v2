import React, { useState } from "react";
import { Col, DatePicker, Row, Button, Modal, Table, Space, Input, Dropdown, Menu, Select } from "antd";
import { DownloadOutlined, FileExcelOutlined, FileTextOutlined, CalendarOutlined } from "@ant-design/icons";
import AttendanceChart from "../components/AttendanceChart";
import "../styles/theme.css";
import * as XLSX from 'xlsx';
import dayjs from 'dayjs';

const { Search } = Input;
const { RangePicker } = DatePicker;
const { Option } = Select;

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
  const [isExportModalVisible, setIsExportModalVisible] = useState(false);
  const [chartKey, setChartKey] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [exportTimeRange, setExportTimeRange] = useState('today');
  const [customDateRange, setCustomDateRange] = useState([null, null]);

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

  // Filter data based on date range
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
      const recordDate = parseCustomDate(record.attendancedatetime);
      return recordDate >= startDate && recordDate <= endDate;
    });
  };

  // Generate date range for Excel headers
  const generateDateRange = (startDate, endDate) => {
    const dates = [];
    const current = new Date(startDate);
    
    while (current <= endDate) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return dates;
  };

  // Handle attendance status toggle
  const handleStatusToggle = (record) => {
    console.log(`Toggling status for ${record.name}`);
  };

  // Function to convert data to CSV format
  const exportToCSV = () => {
    const dateFilteredData = getFilteredDataByDate();
    const currentDate = new Date().toLocaleDateString();
    const headers = ['User ID', 'Name', 'Membership', 'Attendance Date & Time', 'Status'];
    
    const csvContent = [
      headers.join(','),
      ...dateFilteredData
        .sort((a, b) => parseCustomDate(b.attendancedatetime) - parseCustomDate(a.attendancedatetime))
        .map(record => [
          record.userid,
          record.name,
          record.membership,
          record.attendancedatetime,
          record.status
        ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `attendance_report_${currentDate.replace(/\//g, '-')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsExportModalVisible(false);
  };

  // Function to convert data to XLSX format (Timeline format)
  const exportToXLSX = () => {
    const dateFilteredData = getFilteredDataByDate();
    const currentDate = new Date();
    
    // Determine date range based on selection
    let startDate, endDate;
    switch (exportTimeRange) {
      case 'today':
        startDate = endDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
        break;
      case 'last15days':
        startDate = new Date(currentDate.getTime() - (15 * 24 * 60 * 60 * 1000));
        endDate = currentDate;
        break;
      case 'custom':
        if (customDateRange[0] && customDateRange[1]) {
          startDate = customDateRange[0].toDate();
          endDate = customDateRange[1].toDate();
        } else {
          startDate = endDate = currentDate;
        }
        break;
      default:
        startDate = endDate = currentDate;
    }

    const dateRange = generateDateRange(startDate, endDate);
    
    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    
    // Create timeline format similar to the image
    const worksheetData = [];
    
    // Title row
    worksheetData.push(['Custom Report Timeline', currentDate.toLocaleDateString()]);
    worksheetData.push([]); // Empty row
    
    // Header row with dates
    const headerRow = ['S.No', 'Name'];
    dateRange.forEach(date => {
      const monthDay = `${date.toLocaleDateString('en-US', { month: 'short' })}-${date.getDate().toString().padStart(2, '0')}`;
      headerRow.push(monthDay);
    });
    worksheetData.push(headerRow);
    
    // Get unique users
    const uniqueUsers = [...new Set(dateFilteredData.map(record => record.name))];
    
    // Create attendance grid
    uniqueUsers.forEach((userName, index) => {
      const row = [index + 1, userName];
      
      // For each date, check if user was present
      dateRange.forEach(date => {
        const dateStr = date.toLocaleDateString('en-GB', { 
          day: '2-digit', 
          month: '2-digit', 
          year: '2-digit' 
        });
        
        const attendanceRecord = dateFilteredData.find(record => {
          const recordDate = parseCustomDate(record.attendancedatetime);
          return record.name === userName && 
                 recordDate.toDateString() === date.toDateString();
        });
        
        if (attendanceRecord) {
          row.push(attendanceRecord.status === 'Present' ? 'P' : 'A');
        } else {
          row.push(''); // Empty cell for no record
        }
      });
      
      worksheetData.push(row);
    });
    
    // Add empty rows for remaining slots (up to 20 as shown in image)
    for (let i = uniqueUsers.length; i < 20; i++) {
      const emptyRow = [i + 1, ''];
      dateRange.forEach(() => emptyRow.push(''));
      worksheetData.push(emptyRow);
    }
    
    // Add summary rows
    worksheetData.push([]); // Empty row
    const totalPresentRow = ['Total Present'];
    const totalAbsentRow = ['Total Absent'];
    
    dateRange.forEach(date => {
      const dateStr = date.toLocaleDateString('en-GB', { 
        day: '2-digit', 
        month: '2-digit', 
        year: '2-digit' 
      });
      
      const dayRecords = dateFilteredData.filter(record => {
        const recordDate = parseCustomDate(record.attendancedatetime);
        return recordDate.toDateString() === date.toDateString();
      });
      
      const presentCount = dayRecords.filter(r => r.status === 'Present').length;
      const absentCount = dayRecords.filter(r => r.status === 'Absent').length;
      
      totalPresentRow.push(presentCount || '');
      totalAbsentRow.push(absentCount || '');
    });
    
    worksheetData.push(totalPresentRow);
    worksheetData.push(totalAbsentRow);
    
    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Set column widths
    const colWidths = [{ wch: 6 }, { wch: 15 }]; // S.No and Name columns
    dateRange.forEach(() => colWidths.push({ wch: 8 })); // Date columns
    ws['!cols'] = colWidths;
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance Timeline');
    
    // Download file
    const fileName = `attendance_timeline_${exportTimeRange}_${currentDate.toLocaleDateString().replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(wb, fileName);
    setIsExportModalVisible(false);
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

  const handleShowExportModal = () => {
    setIsExportModalVisible(true);
  };

  const handleHideExportModal = () => {
    setIsExportModalVisible(false);
  };

  // Export dropdown menu
  const exportMenu = (
    <Menu>
      <Menu.Item key="csv" icon={<FileTextOutlined />} onClick={handleShowExportModal}>
        Export Options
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
            onClick={handleShowModal}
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

      {/* Export Options Modal */}
      <Modal
        title="Export Options"
        visible={isExportModalVisible}
        onCancel={handleHideExportModal}
        footer={[
          <Button key="cancel" onClick={handleHideExportModal}>
            Cancel
          </Button>,
          <Button key="csv" icon={<FileTextOutlined />} onClick={exportToCSV}>
            Export CSV
          </Button>,
          <Button key="xlsx" type="primary" icon={<FileExcelOutlined />} onClick={exportToXLSX}>
            Export Excel Timeline
          </Button>
        ]}
        width={600}
      >
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Select Time Range:
          </label>
          <Select
            style={{ width: '100%', marginBottom: '15px' }}
            value={exportTimeRange}
            onChange={setExportTimeRange}
          >
            <Option value="today">Today</Option>
            <Option value="last15days">Last 15 Days</Option>
            <Option value="custom">Custom Range</Option>
          </Select>
        </div>

        {exportTimeRange === 'custom' && (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Select Date Range:
            </label>
            <RangePicker
              style={{ width: '100%' }}
              value={customDateRange}
              onChange={setCustomDateRange}
            />
          </div>
        )}

        <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
            <strong>Export Formats:</strong>
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>
            • <strong>CSV:</strong> Standard table format with all attendance data
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>
            • <strong>Excel Timeline:</strong> Calendar-style format showing P/A for each date
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default Attendance;