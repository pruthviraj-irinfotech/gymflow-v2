import React, { useState, useEffect } from "react";
import { Row, Col, Table, Button, Space, Input, DatePicker, Popover, Checkbox, Tag } from "antd";
import { FilterOutlined, PrinterOutlined, PushpinOutlined, EditOutlined, SaveOutlined } from "@ant-design/icons";
import "../styles/theme.css";
import { toast } from "react-toastify";
import dayjs from "dayjs";

const { Search } = Input;

const Payments = () => {
  // Sample data
  const dataRecords = [
    {
      key: "1",
      receiptno: "G-0021",
      date: "June 14 2024",
      membership: "Basic",
      status: "Complete",
      amount: "2000",
      paymentType: "UPI",
      membershipPeriod: "1 month",
      description: `Receipt no: G-0021, Date: June 14 2024, Membership: Basic, Amount: 2000.`,
      datePosted: new Date("2024-06-14"),
    },
    {
      key: "2",
      receiptno: "G-0022",
      date: "June 20 2024",
      membership: "Bronze",
      status: "Pending",
      amount: "3000",
      paymentType: "Cash",
      membershipPeriod: "3 months",
      description: "G-0022 June 20 2024 Bronze Pending",
      datePosted: new Date("2024-06-20"),
    },
    {
      key: "3",
      receiptno: "G-0023",
      date: "June 21 2024",
      membership: "Silver",
      status: "Complete",
      amount: "5000",
      paymentType: "Card",
      membershipPeriod: "6 months",
      description: "G-0023 June 21 2024 Silver Complete",
      datePosted: new Date("2024-06-21"),
    },
    {
      key: "4",
      receiptno: "G-0024",
      date: "May 15 2024",
      membership: "Basic",
      status: "Complete",
      amount: "2000",
      paymentType: "UPI",
      membershipPeriod: "1 month",
      description: "G-0024 May 15 2024 Basic Complete",
      datePosted: new Date("2024-05-15"),
    },
    {
      key: "5",
      receiptno: "G-0025",
      date: "April 10 2024",
      membership: "Bronze",
      status: "Complete",
      amount: "3000",
      paymentType: "Cash",
      membershipPeriod: "12 months",
      description: "G-0025 April 10 2024 Bronze Complete",
      datePosted: new Date("2024-04-10"),
    },
  ];

  // State management
  const [data, setData] = useState(dataRecords);
  const [filteredData, setFilteredData] = useState(dataRecords);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [pinnedKeys, setPinnedKeys] = useState([]);
  const [editingKey, setEditingKey] = useState("");
  const [editingValue, setEditingValue] = useState("");
  const [expandedRowKeys, setExpandedRowKeys] = useState([]);
  const [filterVisible, setFilterVisible] = useState(false);
  
  // Filter states
  const [datePosted, setDatePosted] = useState([]);
  const [membershipType, setMembershipType] = useState([]);
  const [membershipPeriod, setMembershipPeriod] = useState([]);
  const [paymentType, setPaymentType] = useState([]);
  const [checkAll, setCheckAll] = useState(false);

  // Apply filters whenever filter states change
  useEffect(() => {
    applyAllFilters();
  }, [searchText, fromDate, toDate, datePosted, membershipType, membershipPeriod, paymentType, data]);

  const applyAllFilters = () => {
    let filtered = [...data];

    // Search filter
    if (searchText) {
      filtered = filtered.filter(item =>
        item.receiptno.toLowerCase().includes(searchText.toLowerCase()) ||
        item.membership.toLowerCase().includes(searchText.toLowerCase()) ||
        item.status.toLowerCase().includes(searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Date range filter
    if (fromDate) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.datePosted);
        return itemDate >= fromDate.toDate();
      });
    }

    if (toDate) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.datePosted);
        return itemDate <= toDate.toDate();
      });
    }

    // Date posted filter (last 1, 3, 6 months)
    if (datePosted.length > 0) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.datePosted);
        const now = new Date();
        
        return datePosted.some(period => {
          const months = parseInt(period);
          const periodDate = new Date();
          periodDate.setMonth(now.getMonth() - months);
          return itemDate >= periodDate;
        });
      });
    }

    // Membership type filter
    if (membershipType.length > 0) {
      filtered = filtered.filter(item =>
        membershipType.some(type => 
          item.membership.toLowerCase() === type.toLowerCase()
        )
      );
    }

    // Membership period filter
    if (membershipPeriod.length > 0) {
      filtered = filtered.filter(item =>
        membershipPeriod.includes(item.membershipPeriod)
      );
    }

    // Payment type filter
    if (paymentType.length > 0) {
      filtered = filtered.filter(item =>
        paymentType.some(type => 
          item.paymentType.toLowerCase() === type.toLowerCase()
        )
      );
    }

    // Sort pinned items to top
    const pinnedItems = filtered.filter(item => pinnedKeys.includes(item.key));
    const unpinnedItems = filtered.filter(item => !pinnedKeys.includes(item.key));
    
    setFilteredData([...pinnedItems, ...unpinnedItems]);
  };

  // Print receipt function
  const printPaymentReceipt = (record) => {
    const printWindow = window.open('', '_blank');
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; background: white; }
          .receipt-container { max-width: 400px; margin: 0 auto; border: 2px solid #000; padding: 20px; }
          .header { text-align: center; margin-bottom: 20px; border-bottom: 1px solid #ccc; padding-bottom: 10px; }
          .receipt-title { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
          .receipt-row { display: flex; justify-content: space-between; margin: 10px 0; padding: 5px 0; }
          .receipt-row.total { border-top: 2px solid #000; font-weight: bold; font-size: 18px; }
          .label { font-weight: bold; }
          .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          @media print { body { margin: 0; } }
        </style>
      </head>
      <body>
        <div class="receipt-container">
          <div class="header">
            <div class="receipt-title">PAYMENT RECEIPT</div>
            <div>Thank you for your payment</div>
          </div>
          <div class="receipt-row"><span class="label">Receipt No:</span><span>${record.receiptno}</span></div>
          <div class="receipt-row"><span class="label">Date:</span><span>${record.date}</span></div>
          <div class="receipt-row"><span class="label">Membership:</span><span>${record.membership}</span></div>
          <div class="receipt-row"><span class="label">Status:</span><span>${record.status}</span></div>
          <div class="receipt-row"><span class="label">Payment Type:</span><span>${record.paymentType}</span></div>
          <div class="receipt-row"><span class="label">Membership Period:</span><span>${record.membershipPeriod}</span></div>
          <div class="receipt-row total"><span class="label">Amount:</span><span>₹${record.amount}</span></div>
          <div class="footer">
            <p>This is a computer generated receipt</p>
            <p>Printed on: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    printWindow.document.write(receiptHTML);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  // Event handlers
  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handlePrint = (record) => {
    printPaymentReceipt(record);
    toast.success("Receipt printed successfully!");
  };

  const handlePin = (record) => {
    const newPinnedKeys = [...pinnedKeys];
    if (newPinnedKeys.includes(record.key)) {
      const index = newPinnedKeys.indexOf(record.key);
      newPinnedKeys.splice(index, 1);
      toast.info("Record unpinned!");
    } else {
      newPinnedKeys.push(record.key);
      toast.success("Record pinned to top!");
    }
    setPinnedKeys(newPinnedKeys);
  };

  const handleEdit = (record) => {
    setEditingKey(record.key);
    setEditingValue(record.description);
    setExpandedRowKeys([record.key]);
  };

  const handleSave = (record) => {
    const updatedData = data.map(item => 
      item.key === record.key 
        ? { ...item, description: editingValue }
        : item
    );
    setData(updatedData);
    setEditingKey("");
    setExpandedRowKeys([]);
    toast.success("Record updated successfully!");
  };

  const handleClearAllFilters = () => {
    setDatePosted([]);
    setMembershipType([]);
    setMembershipPeriod([]);
    setPaymentType([]);
    setCheckAll(false);
    setSearchText("");
    setFromDate(null);
    setToDate(null);
    toast.info("All filters cleared!");
  };

  const handleApplyFilters = () => {
    setFilterVisible(false);
    toast.success("Filters applied successfully!");
  };

  // Filter options
  const getDatePostedOptions = () => {
    const countForPeriod = (months) => {
      const periodDate = new Date();
      periodDate.setMonth(periodDate.getMonth() - months);
      return dataRecords.filter(item => new Date(item.datePosted) >= periodDate).length;
    };

    return [
      { label: `Last 1 month (${countForPeriod(1)})`, value: "1" },
      { label: `Last 3 months (${countForPeriod(3)})`, value: "3" },
      { label: `Last 6 months (${countForPeriod(6)})`, value: "6" },
    ];
  };

  const membershipTypeOptions = [
    { label: "Basic membership", value: "basic" },
    { label: "Bronze membership", value: "bronze" },
    { label: "Silver membership", value: "silver" },
  ];

  const membershipPeriodOptions = ["1 month", "3 months", "6 months", "12 months"];
  const paymentTypeOptions = ["Cash", "UPI", "Card"];

  // Filter popover content
  const filterContent = (
    <div style={{ width: '300px', padding: '16px',color:"#3674B5" }}>
      <div style={{ marginBottom: '16px' }}>
        <Button 
          type="link" 
          onClick={handleClearAllFilters} 
          style={{ padding: '0', color: '#faad14' }}
        >
          Clear All
        </Button>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>Date Posted</h4>
        <Checkbox 
          onChange={(e) => {
            setDatePosted(e.target.checked ? ["1", "3", "6"] : []);
            setCheckAll(e.target.checked);
          }} 
          checked={checkAll}
        >
          All
        </Checkbox>
        <Checkbox.Group
          options={getDatePostedOptions()}
          onChange={(value) => {
            setDatePosted(value);
            setCheckAll(value.length === 3);
          }}
          value={datePosted}
          style={{ display: 'flex', flexDirection: 'column', marginTop: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>Membership Type</h4>
        <Checkbox.Group
          options={membershipTypeOptions}
          onChange={setMembershipType}
          value={membershipType}
          style={{ display: 'flex', flexDirection: 'column' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>Membership Period</h4>
        <Checkbox.Group
          options={membershipPeriodOptions}
          onChange={setMembershipPeriod}
          value={membershipPeriod}
          style={{ display: 'flex', flexDirection: 'column' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>Payment Type</h4>
        <Checkbox.Group
          options={paymentTypeOptions}
          onChange={setPaymentType}
          value={paymentType}
          style={{ display: 'flex', flexDirection: 'column' }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        <Button onClick={() => setFilterVisible(false)}>Cancel</Button>
        <Button type="primary" onClick={handleApplyFilters}>Apply</Button>
      </div>
    </div>
  );

  // Table columns
  const columns = [
    {
      title: "Receipt No",
      dataIndex: "receiptno",
      key: "receiptno",
      sorter: (a, b) => a.receiptno.localeCompare(b.receiptno),
      render: (text, record) => (
        <span style={{ 
          fontWeight: pinnedKeys.includes(record.key) ? 'bold' : 'normal',
          color: pinnedKeys.includes(record.key) ? '#1890ff' : 'inherit'
        }}>
          {text}
        </span>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => new Date(a.datePosted) - new Date(b.datePosted),
    },
    {
      title: "Membership",
      dataIndex: "membership",
      key: "membership",
      filters: [
        { text: 'Basic', value: 'Basic' },
        { text: 'Bronze', value: 'Bronze' },
        { text: 'Silver', value: 'Silver' },
      ],
      onFilter: (value, record) => record.membership === value,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      sorter: (a, b) => a.status.localeCompare(b.status),
      render: (status) => (
        <Tag color={status === 'Complete' ? 'green' : 'orange'}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      sorter: (a, b) => parseInt(a.amount) - parseInt(b.amount),
      render: (amount) => `₹${amount}`,
    },
    {
      title: "Payment Type",
      dataIndex: "paymentType",
      key: "paymentType",
      filters: [
        { text: 'Cash', value: 'Cash' },
        { text: 'UPI', value: 'UPI' },
        { text: 'Card', value: 'Card' },
      ],
      onFilter: (value, record) => record.paymentType === value,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small"style={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button
            type="text"
            icon={<PrinterOutlined />}
            onClick={() => handlePrint(record)}
            title="Print Receipt"
          />
          <Button
            type="text"
            icon={<PushpinOutlined />}
            onClick={() => handlePin(record)}
            style={{ color: pinnedKeys.includes(record.key) ? '#1890ff' : undefined }}
            title={pinnedKeys.includes(record.key) ? "Unpin Record" : "Pin Record"}
          />
          <Button
            type="text"
            icon={editingKey === record.key ? <SaveOutlined /> : <EditOutlined />}
            onClick={() => editingKey === record.key ? handleSave(record) : handleEdit(record)}
            title={editingKey === record.key ? "Save Changes" : "Edit Record"}
          />
        </Space>
      ),
    },
  ];

  const hasActiveFilters = searchText || fromDate || toDate || datePosted.length > 0 || 
                          membershipType.length > 0 || membershipPeriod.length > 0 || paymentType.length > 0;

  return (
    <div className="payments-container">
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
        <Col span={6}>
          <div className="date-picker" style={{ marginTop: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px',color:"black" }}>From Date:</label>
            <DatePicker
              value={fromDate}
              onChange={setFromDate}
              format="MMMM D, YYYY"
              placeholder="Select from date"
              style={{ width: '50%' }}
            />
          </div>
        </Col>
        <Col span={6}>
          <div className="date-picker" style={{ marginTop: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px',color:"black" }}>To Date:</label>
            <DatePicker
              value={toDate}
              onChange={setToDate}
              format="MMMM D, YYYY"
              placeholder="Select to date"
              style={{ width: '50%' }}
            />
          </div>
        </Col>
        <Col span={2} style={{ textAlign: 'right', marginTop: '15px' }}>
            <Popover
              placement="bottomRight"
              trigger="click"
              content={filterContent}
              open={filterVisible}
              onOpenChange={setFilterVisible}
            >
              <Button icon={<FilterOutlined />} style={{color:"white",backgroundColor:"#2E5077"}}>Filter</Button>
            </Popover>
         
        </Col>
        
        {/* Active Filters Display */}
        {hasActiveFilters && (
          <Col span={20} style={{ marginBottom: '16px' }}>
            <div style={{ padding: '8px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
              <strong>Active Filters: </strong>
              {searchText && <Tag closable onClose={() => setSearchText("")}>Search: {searchText}</Tag>}
              {fromDate && <Tag closable onClose={() => setFromDate(null)}>From: {fromDate.format('MMM DD, YYYY')}</Tag>}
              {toDate && <Tag closable onClose={() => setToDate(null)}>To: {toDate.format('MMM DD, YYYY')}</Tag>}
              {datePosted.length > 0 && <Tag closable onClose={() => setDatePosted([])}>Period: {datePosted.join(', ')} months</Tag>}
              {membershipType.length > 0 && <Tag closable onClose={() => setMembershipType([])}>Type: {membershipType.join(', ')}</Tag>}
              {membershipPeriod.length > 0 && <Tag closable onClose={() => setMembershipPeriod([])}>Duration: {membershipPeriod.join(', ')}</Tag>}
              {paymentType.length > 0 && <Tag closable onClose={() => setPaymentType([])}>Payment: {paymentType.join(', ')}</Tag>}
              <Button size="small" type="link" onClick={handleClearAllFilters}>Clear All</Button>
            </div>
          </Col>
        )}

        {/* Results Summary */}
        <Col span={20} style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Showing {filteredData.length} of {data.length} records
            {pinnedKeys.length > 0 && <span style={{ marginLeft: '16px', color: '#1890ff' }}>({pinnedKeys.length} pinned)</span>}
          </div>
        </Col>

        <Col span={23}>
          <Table
            dataSource={filteredData}
            columns={columns}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} payments`,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
            expandable={{
              expandedRowRender: (record) => {
                if (editingKey === record.key) {
                  return (
                    <div style={{ padding: '16px' }}>
                      <strong>Edit Description:</strong>
                      <Input
                        value={editingValue}
                        onChange={(e) => setEditingValue(e.target.value)}
                        placeholder="Edit description..."
                        style={{ marginTop: '8px' }}
                      />
                    </div>
                  );
                } else {
                  return (
                    <div style={{ padding: '16px' }}>
                      <strong>Description:</strong>
                      <p style={{ margin: '8px 0 0 0', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                        {record.description}
                      </p>
                      <div style={{ marginTop: '12px', fontSize: '12px', color: '#666' }}>
                        <strong>Additional Details:</strong><br />
                        Payment Type: {record.paymentType} | Membership Period: {record.membershipPeriod}
                      </div>
                    </div>
                  );
                }
              },
              rowExpandable: (record) => record.description !== "Not Expandable",
              expandedRowKeys: expandedRowKeys,
              onExpand: (expanded, record) => {
                setExpandedRowKeys(expanded ? [record.key] : []);
              },
            }}
            onRow={(record) => ({
              onClick: () => {
                const isExpanded = expandedRowKeys.includes(record.key);
                setExpandedRowKeys(isExpanded ? [] : [record.key]);
              },
              style: {
                cursor: 'pointer',
                backgroundColor: pinnedKeys.includes(record.key) ? '#f6ffed' : 'inherit',
              }
            })}
            scroll={{ x: true }}
            size="middle"
            bordered
            rowClassName={(record) => pinnedKeys.includes(record.key) ? 'pinned-row' : ''}
          />
        </Col>
      </Row>
    </div>
  );
};

export default Payments;