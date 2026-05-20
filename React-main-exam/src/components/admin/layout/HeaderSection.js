import React, { useEffect } from 'react';
import { Layout, Avatar, Dropdown, Menu, Modal } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logoutAdmin } from '../../../actions/admin/adminProfileActions';

const { Header } = Layout;

const HeaderSection = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = useSelector((state) => state.authentication.profile);
  const isLoggedIn = useSelector((state) => state.authentication.isLoggedIn);

  const handleLogout = () => {
    Modal.confirm({
      title: 'Confirm Logout',
      content: 'Are you sure you want to logout?',
      okText: 'Yes',
      cancelText: 'No',
      okType: 'danger',
      icon: <LogoutOutlined />,
      onOk() {
        dispatch(logoutAdmin());
      },
    });
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/admin');
    }
  }, [isLoggedIn, navigate]);

  const menuItems = [
    {
      key: 'profile',
      label: (
        <Link to="/admin/editProfile">
          <UserOutlined style={{ marginRight: 8 }} />
          Edit Profile
        </Link>
      ),
    },
    {
      key: 'logout',
      label: (
        <span onClick={handleLogout}>
          <LogoutOutlined style={{ marginRight: 8 }} />
          Logout
        </span>
      ),
    },
  ];

  return (
    <Header
      className="header-section"
      style={{
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#001529',
        justifyContent: 'space-between',
      }}
    >
      <h1 style={{ margin: 0 }}>
        <Link to="/admin/dashboard" style={{ color: 'white' }}>
          Main Exam
        </Link>
      </h1>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          arrow
          trigger={['click']}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <Avatar size="default" icon={<UserOutlined />} />
            <span style={{ marginLeft: 8 }}>
              {profile?.userName || 'Admin'}
            </span>
          </div>
        </Dropdown>
      </div>
    </Header>
  );
};

export default HeaderSection;
