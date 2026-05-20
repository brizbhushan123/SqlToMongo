// components/Login.js

  import React, { useEffect, useState } from 'react';
  import { Form, Input, Button, Checkbox } from 'antd';
  import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
  import {  useNavigate } from 'react-router-dom';  
  import { useDispatch, useSelector } from 'react-redux';
import { loginAdmin,adminProfile,authDetails } from '../../../actions/admin/adminProfileActions';
const AdminLogin = () => {
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const status = useSelector((state) => state.authentication.status);
    const token = useSelector((state) =>state.authentication.token);
    const isLoggedIn = useSelector((state) =>state.authentication.isLoggedIn);
    const navigate = useNavigate();

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };
  const onFinish = async (values) => {
   await dispatch(loginAdmin(values));
   //await dispatch(authDetails());
  };
  useEffect(()=>{
    if(token){
      dispatch(adminProfile());
    }else{
      const oldToken = localStorage.getItem('token');
        if (oldToken) {
          dispatch(adminProfile());
        }
    }
  },[token]);

  useEffect(()=>{
    if(isLoggedIn == true){
      navigate("/admin/dashboard");
    }
  },[isLoggedIn])
  
  return (
    
    <div style={{ width: '300px', margin: 'auto', marginTop: '100px' }}>
      <h2>Main Exam</h2>
      {/* {status === 'succeeded' && <p style={{ color: 'red' }}>{error}</p>} */}
      <Form
        name="loginForm"
        initialValues={{ remember: true }}
        onFinish={onFinish}
      >
        <Form.Item
          name="userName"
          rules={[{ required: true, message: 'Please input your username!' }]}
        >
          <Input placeholder="Username" />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password
            placeholder="Password"
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
          />
        </Form.Item>

        <Form.Item name="isAdmin" valuePropName="checked">
          <Checkbox>Save Password</Checkbox>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Logging In...' : 'Login'}
          </Button>
         
        </Form.Item>
      </Form>
    </div>
  );
};

export default AdminLogin;
