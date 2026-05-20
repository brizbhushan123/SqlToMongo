import React from 'react';
import { Layout } from 'antd';

const { Footer } = Layout;

const FooterSection = () => {
  return (
    <Footer
      style={{
        textAlign: 'center',
        backgroundColor: '#001529',
        color: 'white',
        padding: '20px 50px',
      }}
    >
      Main Exam ©2024 Created by{' '}
      <b style={{ color: 'red' }}>
        Vineet and Awanish Web
      </b>
    </Footer>
  );
};

export default FooterSection;
