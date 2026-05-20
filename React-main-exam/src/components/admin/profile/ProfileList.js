// Import necessary Ant Design components and styles
import React, { useState,useEffect } from 'react';
import { Table, Space, Input, Button, Popconfirm, Select } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { adminGetProfile } from '../../../actions/admin/adminProfileActions';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;

const ProfileList = () => {

  // State for search functionality
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const status = useSelector((state)=>state.profile.status);
  const data = useSelector((state)=>state.profile.rows);
  const recordsTotal = useSelector((state)=>state.profile.recordsTotal);
  const recordsFiltered = useSelector((state)=>state.profile.recordsFiltered)

  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const [ payloadText,setPayloadText ] = useState('')
const editHandle = (record)=>{
  navigate('/admin/editProfile/',{state:{update:record}});
}
const columns = [
  {
    title: 'Name',
    dataIndex: 'USER_ID',
    key: 'USER_ID',
    filters: [
      { text: 'User 1', value: 'User 1' },
      // ... (create filters for other users)
    ],
    onFilter: (value, record) => record.name.indexOf(value) === 0,
  },
  {
    title: 'EMAIL',
    dataIndex: 'EMAIL',
    key: 'EMAIL',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'CONTACT NO',
    dataIndex: 'CONTACT_NO',
    key: 'CONTACT_NO',
  },
  {
    title: 'UPDATE AUTER',
    dataIndex: 'UPDATE_USER_ID',
    key: 'UPDATE_USER_ID',
  },
  {
    title: 'USER_NAME',
    dataIndex: 'USER_NAME',
    key: 'USER_NAME',
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (text, record) => (
      <Space size="middle">
        <Button  icon={<EditOutlined />} onClick={() => editHandle(record)}>
          
        </Button>
        <Popconfirm title="Are you sure?" onConfirm={() => console.log(record,'awnis111')}>
          <Button type="danger" style={{ color: "#ff4d4f" }} icon={<DeleteOutlined />}>
          </Button>
        </Popconfirm>
      </Space>
    ),
  },
];
  useEffect(() => {
    const values = {
      limit:10,
      page:0,
      search:'',
      user_name:''
    }
    setPayloadText(values);
    //console.log(values,'useEfect');
    dispatch(adminGetProfile(values))
  },[dispatch])
  
  // Handlers for search functionality
  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText('');
  };
const handlePageChange = (page,limit)=>{
  const values = {
    limit:limit,
    page:page,
    search:'',
    user_name:''
  }
  setPayloadText(values);
  dispatch(adminGetProfile(values))
}
const handlePageSizeChange = (value)=>{
  console.log("handlePageSizeChange",value);
}
const searchTextValue = (searchItem)=>{
  const {limit,page,search,user_name} = payloadText;
  const values = {
    limit:limit,
    page:page,
    search:searchItem.target.value,
    user_name:''
  }
  setPayloadText(values);
  dispatch(adminGetProfile(values))

}
  

  // Configurations for expandable rows
  const expandedRowRender = (record) => {
    return (
      <p style={{ margin: 0 }}>
        Additional details for {record.name}. (You can customize this area.)
      </p>
    );
  };

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      // Handle row selection
      console.log('Selected Row Keys:', selectedRowKeys);
      console.log('Selected Rows:', selectedRows);
    },
  };

  return (
    <div>
      {/* Search input */}
      <Input.Search
        placeholder="Search by name"
        onKeyUp={searchTextValue}
        enterButton
        style={{ marginBottom: 16 }}
      />
      {/* Table component */}
      <Table
        dataSource={data}
        columns={columns}
        pagination={{  onChange: handlePageChange,
          onShowSizeChange: handlePageSizeChange,
          pageSize:recordsFiltered, showSizeChanger: true, pageSizeOptions: ['10','20','50', '100', '200'] , total: recordsTotal}}
        expandable={{ expandedRowRender }}
        rowSelection={rowSelection}
        onRow={(record) => ({
          onClick: () => console.log(record),
        })}
      />
    </div>
  );
};

export default ProfileList;
