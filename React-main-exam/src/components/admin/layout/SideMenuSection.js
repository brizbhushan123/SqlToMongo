import { NotificationOutlined, 
  SettingOutlined,
  BookOutlined,
  QuestionCircleOutlined, 
  ReadOutlined ,
  ProfileOutlined,
  FileTextOutlined,
  FormOutlined,
  SolutionOutlined} from '@ant-design/icons';
import { Menu, Layout } from 'antd';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const { Sider } = Layout;

const items = [
  {
    key: 'sub1',
    icon: <SolutionOutlined />,
    label: 'Test Manager',
    children: [
      {
        key: '1',
        icon: <BookOutlined />,
        label:'Question Bank',
        children:[
          {
        key: '1',
        icon: <ReadOutlined/>,
        label: <Link to="/admin/subject/">Subjects</Link>,
          },
          {
            key: '2',
            icon: <ProfileOutlined />,
            label: <Link to="/admin/topic/">Topics</Link>,
          },
          {
            key: '3',
            icon: <FileTextOutlined />,
            label: <Link to="/admin/sub-topic/">Sub -Topics</Link>,
          },
          {
            key: '4',
            icon:<QuestionCircleOutlined />,
            label: <Link to="/admin/addQuestion/">Questions</Link>,
          },
        ]
      },
      
      
      {
        key: '5',
        icon:<FormOutlined />,
        label: <Link to="/admin/test">Test</Link>,
      },
      // {
      //   key: '5',
      //   label: 'Option',
      // },
    ],
  },
  {
    key: 'sub2',
    icon: <NotificationOutlined />,
    label: 'Menu 2',
    children: [
      // { key: '6', label: 'Option 5' },
      // { key: '7', label: 'Option 6' },
    ],
  },
  {
    key: 'sub3',
    icon: <SettingOutlined />,
    label: 'Settings',
    children: [
      {
        key: '8',
        label: <Link to="/admin/profileList/">Profile List</Link>,
      },
      // { key: '9', label: 'Option 5' },
      // { key: '10', label: 'Option 6' },
    ],
  },
];

const SideMenuSection = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleMenu = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Sider collapsible collapsed={collapsed} onCollapse={toggleMenu} width={250}>
      <div className="logo" />
      <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} />
    </Sider>
  );
};

export default SideMenuSection;
