import React, { useState } from "react";
import { Col, DatePicker, Row, Button, Table, Space, Input, Select, Tag, Card } from "antd";
import { DownloadOutlined, FileExcelOutlined, FileTextOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import AttendanceChart from "../components/AttendanceChart";
import "../styles/theme.css";
import * as XLSX from 'xlsx';

const { Search } = Input;
const { RangePicker } = DatePicker;
const { Option } = Select;

// Extended static data for 30-day timeline demonstration
const staticTimelineData = [
  { 
    name: "John Smith", 
    data: ["P", "P", "A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P"] 
  },
  { 
    name: "Alice Johnson", 
    data: ["P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P"] 
  },
  { 
    name: "Bob Wilson", 
    data: ["A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A"] 
  },
  { 
    name: "Sarah Davis", 
    data: ["P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P"] 
  },
  { 
    name: "Mike Brown", 
    data: ["P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A"] 
  },
  { 
    name: "Emma Taylor", 
    data: ["A", "P", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "P"] 
  },
  { 
    name: "David Miller", 
    data: ["P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P"] 
  },
  { 
    name: "Lisa Anderson", 
    data: ["P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P"] 
  },
  { 
    name: "James Wilson", 
    data: ["A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "A", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A"] 
  },
  { 
    name: "Maria Garcia", 
    data: ["P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P"] 
  },
  { 
    name: "Robert Lee", 
    data: ["P", "P", "P", "A", "P", "A", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "A", "P", "A", "P", "P", "P", "P", "A", "P", "P", "A", "P"] 
  },
  { 
    name: "Jennifer Clark", 
    data: ["A", "P", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P"] 
  },
  { 
    name: "Michael White", 
    data: ["P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "A"] 
  },
  { 
    name: "Jessica Martinez", 
    data: ["P", "A", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "P", "A", "P", "P", "P", "P"] 
  },
  { 
    name: "Daniel Thompson", 
    data: ["A", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P", "A", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P", "A", "P", "P"] 
  },
];

const dataRecords = [
  // Recent dates for timeline demonstration
  {
    key: "1",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "19-08-25 6:00 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "2",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "18-08-25 6:00 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
  {
    key: "3",
    userid: "G-0021",
    name: "John",
    membership: "Basic",
    attendancedatetime: "17-08-25 6:00 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "4",
    userid: "G-0022",
    name: "Jack",
    membership: "Basic",
    attendancedatetime: "19-08-25 7:00 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "5",
    userid: "G-0022",
    name: "Jack",
    membership: "Basic",
    attendancedatetime: "18-08-25 7:00 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "6",
    userid: "G-0022",
    name: "Jack",
    membership: "Basic",
    attendancedatetime: "16-08-25 7:00 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
  {
    key: "7",
    userid: "G-0023",
    name: "Alice",
    membership: "Premium",
    attendancedatetime: "19-08-25 5:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "8",
    userid: "G-0023",
    name: "Alice",
    membership: "Premium",
    attendancedatetime: "17-08-25 5:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "9",
    userid: "G-0023",
    name: "Alice",
    membership: "Premium",
    attendancedatetime: "15-08-25 5:30 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
  {
    key: "10",
    userid: "G-0024",
    name: "Bob",
    membership: "Basic",
    attendancedatetime: "19-08-25 8:00 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
  {
    key: "11",
    userid: "G-0024",
    name: "Bob",
    membership: "Basic",
    attendancedatetime: "18-08-25 8:00 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "12",
    userid: "G-0025",
    name: "Sarah",
    membership: "Premium",
    attendancedatetime: "19-08-25 7:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "13",
    userid: "G-0025",
    name: "Sarah",
    membership: "Premium",
    attendancedatetime: "16-08-25 7:30 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "14",
    userid: "G-0026",
    name: "Mike",
    membership: "Silver",
    attendancedatetime: "18-08-25 6:15 PM",
    status: "Present",
    action: "Mark as Present",
  },
  {
    key: "15",
    userid: "G-0026",
    name: "Mike",
    membership: "Silver",
    attendancedatetime: "17-08-25 6:15 PM",
    status: "Absent",
    action: "Mark as Absent",
  },
];

function AttendanceReport() {
  const navigate = useNavigate();
  const [chartKey, setChartKey] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [exportTimeRange, setExportTimeRange] = useState('last30days');
  const [customDateRange, setCustomDateRange] = useState([null, null]);
  const [showExportOptions, setShowExportOptions] = useState(false);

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
      case 'last30days':
        startDate = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
        endDate = today;
        break;
      case 'custom':
        if (customDateRange[0] && customDateRange[1]) {
          startDate = customDateRange[0].toDate();
          endDate = customDateRange[1].toDate();
        } else {
          return filteredData;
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
    setShowExportOptions(false);
  };

  // Function to convert data to XLSX format (Timeline format)
  const exportToXLSX = () => {
    const dateFilteredData = getFilteredDataByDate();
    const currentDate = new Date();
    
    let startDate, endDate;
    switch (exportTimeRange) {
      case 'today':
        startDate = endDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
        break;
      case 'last30days':
        startDate = new Date(currentDate.getTime() - (30 * 24 * 60 * 60 * 1000));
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
    const wb = XLSX.utils.book_new();
    const worksheetData = [];
    
    worksheetData.push(['Custom Report Timeline', currentDate.toLocaleDateString()]);
    worksheetData.push([]);
    
    const headerRow = ['S.No', 'Name'];
    dateRange.forEach(date => {
      const monthDay = `${date.toLocaleDateString('en-US', { month: 'short' })}-${date.getDate().toString().padStart(2, '0')}`;
      headerRow.push(monthDay);
    });
    worksheetData.push(headerRow);
    
    const uniqueUsers = [...new Set(dateFilteredData.map(record => record.name))];
    
    uniqueUsers.forEach((userName, index) => {
      const row = [index + 1, userName];
      
      dateRange.forEach(date => {
        const attendanceRecord = dateFilteredData.find(record => {
          const recordDate = parseCustomDate(record.attendancedatetime);
          return record.name === userName && 
                 recordDate.toDateString() === date.toDateString();
        });
        
        if (attendanceRecord) {
          row.push(attendanceRecord.status === 'Present' ? 'P' : 'A');
        } else {
          row.push('');
        }
      });
      
      worksheetData.push(row);
    });
    
    for (let i = uniqueUsers.length; i < 20; i++) {
      const emptyRow = [i + 1, ''];
      dateRange.forEach(() => emptyRow.push(''));
      worksheetData.push(emptyRow);
    }
    
    worksheetData.push([]);
    const totalPresentRow = ['Total Present'];
    const totalAbsentRow = ['Total Absent'];
    
    dateRange.forEach(date => {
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
    
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    const colWidths = [{ wch: 6 }, { wch: 15 }];
    dateRange.forEach(() => colWidths.push({ wch: 8 }));
    ws['!cols'] = colWidths;
    
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance Timeline');
    
    const fileName = `attendance_timeline_${exportTimeRange}_${currentDate.toLocaleDateString().replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(wb, fileName);
    setShowExportOptions(false);
  };

  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handleBackToAttendance = () => {
    navigate('/attendance'); // Adjust the path according to your routing setup
  };

  // Generate date range for timeline table (last 30 days)
  const getTimelineDateRange = () => {
    const today = new Date();
    const dates = [];
    
    // Generate last 30 days including today
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date);
    }
    
    return dates;
  };

  // Get unique users for timeline
  const getUniqueUsers = () => {
    const users = [...new Set(dataRecords.map(record => ({ 
      name: record.name, 
      userid: record.userid,
      membership: record.membership 
    })))];
    
    // Add empty rows to make it 20 total (as shown in your reference image)
    const totalRows = 20;
    const emptyRowsNeeded = totalRows - users.length;
    
    for (let i = 0; i < emptyRowsNeeded; i++) {
      users.push({ name: '', userid: '', membership: '' });
    }
    
    return users;
  };

  // Get attendance status for specific user and date
  const getAttendanceStatus = (userName, date) => {
    if (!userName) return '';
    
    const dateStr = date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: '2-digit' 
    });
    
    const record = dataRecords.find(record => {
      const recordDate = parseCustomDate(record.attendancedatetime);
      return record.name === userName && 
             recordDate.toDateString() === date.toDateString();
    });
    
    if (!record) return '';
    return record.status === 'Present' ? 'P' : 'A';
  };

  // Render timeline table with static data for 30 days
  const renderTimelineTable = () => {
    const dates = getTimelineDateRange();
    
    // Create dynamic columns
    const timelineColumns = [
      {
        title: 'S.No',
        dataIndex: 'sno',
        key: 'sno',
        width: 60,
        fixed: 'left',
        render: (text, record, index) => {
          if (record.key === 'total-present') return '';
          if (record.key === 'total-absent') return '';
          return index + 1;
        },
      },
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        width: 150,
        fixed: 'left',
        render: (text, record) => {
          if (record.key === 'total-present') return <strong style={{ color: '#52c41a' }}>Total Present</strong>;
          if (record.key === 'total-absent') return <strong style={{ color: '#f5222d' }}>Total Absent</strong>;
          return text || '';
        },
      }
    ];
    
    // Add date columns for 30 days
    dates.forEach((date, index) => {
      const dateKey = `date-${index}`;
      const dateLabel = date.toLocaleDateString('en-US', { 
        month: 'short',
        day: '2-digit'
      });
      
      timelineColumns.push({
        title: dateLabel,
        dataIndex: dateKey,
        key: dateKey,
        width: 50,
        align: 'center',
        render: (status, record) => {
          if (record.key === 'total-present' || record.key === 'total-absent') {
            return <strong style={{ 
              color: record.key === 'total-present' ? '#52c41a' : '#f5222d',
              fontSize: '11px'
            }}>{status || '0'}</strong>;
          }
          
          if (!status) return '';
          
          const style = {
            color: status === 'P' ? '#52c41a' : '#f5222d',
            fontWeight: 'bold',
            fontSize: '12px'
          };
          
          return <span style={style}>{status}</span>;
        },
      });
    });
    
    // Prepare data using static data (extended to 30 days)
    const timelineData = [];
    
    // Add user rows
    staticTimelineData.forEach((user, index) => {
      const rowData = {
        key: `user-${index}`,
        sno: index + 1,
        name: user.name,
      };
      
      user.data.forEach((status, dateIndex) => {
        const dateKey = `date-${dateIndex}`;
        rowData[dateKey] = status;
      });
      
      timelineData.push(rowData);
    });
        
    // Calculate totals for each date
    const totalPresentRow = { key: 'total-present', name: 'Total Present' };
    const totalAbsentRow = { key: 'total-absent', name: 'Total Absent' };
    
    dates.forEach((date, dateIndex) => {
      const dateKey = `date-${dateIndex}`;
      
      let presentCount = 0;
      let absentCount = 0;
      
      staticTimelineData.forEach(user => {
        if (user.data[dateIndex] === 'P') presentCount++;
        if (user.data[dateIndex] === 'A') absentCount++;
      });
      
      totalPresentRow[dateKey] = presentCount || '';
      totalAbsentRow[dateKey] = absentCount || '';
    });
    
    const finalData = [...timelineData, totalPresentRow, totalAbsentRow];
    
    return (
      <Table
        columns={timelineColumns}
        dataSource={finalData}
        pagination={false}
        scroll={{ x: 1800, y: 700 }}
        size="medium"
        bordered
        rowClassName={(record) => {
          if (record.key === 'total-present') return 'total-present-row';
          if (record.key === 'total-absent') return 'total-absent-row';
          return '';
        }}
      />
    );
  };

  return (
    <div className="attendance-report-container" style={{ padding: '20px' }}>
      {/* Custom CSS for timeline table */}
      <style jsx>{`
        .attendance-report-container .ant-table-tbody .total-present-row td {
          background-color: #f0f9ff !important;
          font-weight: bold !important;
          border-top: 2px solid #1890ff !important;
        }
        .attendance-report-container .ant-table-tbody .total-absent-row td {
          background-color: #fef2f2 !important;
          font-weight: bold !important;
        }
        .attendance-report-container .ant-table-thead th {
          background-color: #fafafa !important;
          font-weight: 600 !important;
        }
        .attendance-report-container .ant-table-cell {
          padding: 6px 3px !important;
          font-size: 12px !important;
        }
        .attendance-report-container .ant-table-thead .ant-table-cell {
          padding: 8px 3px !important;
          font-size: 11px !important;
        }
      `}</style>
      
      {/* Header Section */}
      <Row gutter={16} style={{ marginBottom: '20px' }}>
        <Col span={24}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Button 
                icon={<ArrowLeftOutlined />} 
                onClick={handleBackToAttendance}
                style={{ marginRight: '15px' }}
              >
                Back
              </Button>
              <h1 style={{ margin: 0, fontSize: '28px', color: '#2E5077' }}>Attendance Report</h1>
            </div>
            <Space>
              <Button 
                type="primary" 
                icon={<DownloadOutlined />}
                onClick={() => setShowExportOptions(!showExportOptions)}
                style={{ backgroundColor: "#2E5077" }}
              >
                Export Report
              </Button>
            </Space>
          </div>
        </Col>
      </Row>

      {/* Export Options Card */}
      {showExportOptions && (
        <Card 
          title="Export Options" 
          style={{ marginBottom: '20px' }}
          extra={<Button type="text" onClick={() => setShowExportOptions(false)}>✕</Button>}
        >
          <Row gutter={16}>
            <Col span={12}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Select Time Range:
                </label>
                <Select
                  style={{ width: '100%',border: '2px solid #d9d9d9', borderRadius: '4px' }}
                  value={exportTimeRange}
                  onChange={setExportTimeRange}
                >
                  <Option value="today">Today</Option>
                  <Option value="last30days">Last 30 Days</Option>
                  <Option value="custom">Custom Range</Option>
                </Select>
              </div>

              {exportTimeRange === 'custom' && (
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Select Date Range:
                  </label>
                  <RangePicker
                    style={{ width: '100%' }}
                    value={customDateRange}
                    onChange={setCustomDateRange}
                  />
                </div>
              )}
            </Col>
            <Col span={12}>
              <div style={{ padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '6px' }}>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: '#333' }}>
                  Export Formats:
                </p>
                <p style={{ margin: '8px 0', fontSize: '13px', color: '#666' }}>
                  • <strong>CSV:</strong> Standard table format with all attendance data
                </p>
                <p style={{ margin: '8px 0', fontSize: '13px', color: '#666' }}>
                  • <strong>Excel Timeline:</strong> Calendar-style format showing P/A for each date
                </p>
              </div>
            </Col>
          </Row>
          <Row style={{ marginTop: '15px' }}>
            <Col span={24} style={{ textAlign: 'right' }}>
              <Space>
                <Button icon={<FileTextOutlined />} onClick={exportToCSV}>
                  Export CSV
                </Button>
                <Button type="primary" icon={<FileExcelOutlined />} onClick={exportToXLSX}>
                  Export Excel Timeline
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>
      )}

      {/* Attendance Chart */}
      <Card title="Attendance Overview" style={{ marginBottom: '20px' }}>
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            minHeight: '400px',
            width: '100%'
            }}>
            <div style={{ 
                transform: 'scale(1.1)',
                transformOrigin: 'center',
                width: '800px',
                height: '400px',
            }}>
                <AttendanceChart />
            </div>
        </div>      
        </Card>

      {/* Timeline View */}
      <Card title="30-Day Attendance Timeline">
        {renderTimelineTable()}
      </Card>
    </div>
  );
}

export default AttendanceReport;