import React, { useState } from "react";
import { Row, Col, Table, Button, Space, Input } from "antd";
import "../styles/theme.css";
import Modal1 from "../components/Modal1";
import Modal2 from "../components/Modal2";

const { Search } = Input;

const Members = () => {
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [isModalVisible2, setIsModalVisible2] = useState(false);
  const [searchText, setSearchText] = useState("");

  const showModal1 = () => {
    setIsModalVisible1(true);
  };

  const hideModal1 = () => {
    setIsModalVisible1(false);
  };

  const showModal2 = () => {
    setIsModalVisible2(true);
  };

  const hideModal2 = () => {
    setIsModalVisible2(false);
  };

  // Sample data
  const dataSource = [
    {
      key: '1',
      name: 'Anup',
      membership: 'Basic',
      period: '3 months',
      amount: 2000.00,
      startDate: '14 June, 2024',
      endDate: '14 September, 2024',
    },
    {
      key: '2',
      name: 'Varun Kumar',
      membership: 'Bronze',
      period: '6 months',
      amount: 3000.00,
      startDate: '20 June, 2024',
      endDate: '20 September, 2024',
    },
    {
      key: '3',
      name: 'Hemanth',
      membership: 'Silver',
      period: '12 months',
      amount: 3000.00,
      startDate: '21 June, 2024',
      endDate: '21 September, 2024',
    },
  ];

  // Filter data based on search text
  const filteredData = dataSource.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchText.toLowerCase())
    )
  );

  // Table columns configuration
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Membership',
      dataIndex: 'membership',
      key: 'membership',
      filters: [
        { text: 'Basic', value: 'Basic' },
        { text: 'Bronze', value: 'Bronze' },
        { text: 'Silver', value: 'Silver' },
      ],
      onFilter: (value, record) => record.membership === value,
    },
    {
      title: 'Period',
      dataIndex: 'period',
      key: 'period',
    },
    {
      title: 'Amount (in Rs)',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `₹${amount.toFixed(2)}`,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      key: 'startDate',
    },
    {
      title: 'End Date',
      dataIndex: 'endDate',
      key: 'endDate',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle"style={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button 
            type="primary" 
            size="small" 
            onClick={showModal1}
            className="renew-button"
          >
            Renew
          </Button>
          <Button 
            type="default" 
            size="small" 
            onClick={showModal2}
            className="notify-button"
          >
            Notify
          </Button>
        </Space>
      ),
    },
  ];

  const handleSearch = (value) => {
    setSearchText(value);
  };

  return (
    <div className="members-container">
      <Row gutter={16}>
        <Col span={22} className="search-bar-container">
          <h1 className="search-title">Search:</h1>
          <Search
            placeholder="Search members..."
            allowClear
            // enterButton="Search"
            size="large"
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: '25%' }}
          />
        </Col>
        <Col span={22} style={{ marginTop: '20px' }}>
          <Table
            dataSource={filteredData}
            columns={columns}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} members`,
            }}
            scroll={{ x: true }}
            size="middle"
            bordered
          />
        </Col>
      </Row>
      
      {isModalVisible1 && (
        <Modal1 visible={true} onClose={hideModal1} />
      )}
      {isModalVisible2 && (
        <Modal2 visible={true} onClose={hideModal2} />
      )}
    </div>
  );
};

export default Members;