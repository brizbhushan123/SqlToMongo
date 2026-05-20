import React from 'react';
import { Layout, Menu } from 'antd';
import {
  BookOutlined,
  AppstoreAddOutlined,
  OrderedListOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

const AddQuestion  = ()=>{
    return(
        <>
        <Layout style={{ minHeight: '100vh' }}>
      <Sider width={250} style={{ background: '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['subject']}
          style={{ height: '100%', borderRight: 0 }}
        >
          <Menu.SubMenu key="subject" icon={<BookOutlined />} title="Subject">
            <Menu.Item key="math">Math</Menu.Item>
            <Menu.Item key="science">Science</Menu.Item>
          </Menu.SubMenu>

          <Menu.SubMenu key="subsubject" icon={<AppstoreAddOutlined />} title="Subsubject">
            <Menu.Item key="algebra">Algebra</Menu.Item>
            <Menu.Item key="geometry">Geometry</Menu.Item>
          </Menu.SubMenu>

          <Menu.SubMenu key="topic" icon={<OrderedListOutlined />} title="Topic">
            <Menu.Item key="linear">Linear Equations</Menu.Item>
            <Menu.Item key="angles">Angles</Menu.Item>
          </Menu.SubMenu>

          <Menu.SubMenu key="questionType" icon={<QuestionCircleOutlined />} title="Question Type">
            <Menu.Item key="mcq">MCQ</Menu.Item>
            <Menu.Item key="short">Short Answer</Menu.Item>
          </Menu.SubMenu>
        </Menu>
      </Sider>
    </Layout>
        </>
    )

}

export default AddQuestion