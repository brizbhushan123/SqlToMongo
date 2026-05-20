import { useLocation, useNavigate } from "react-router-dom";
import { Form, Input, DatePicker, Select, Switch, Button } from 'antd';
import React, { useState } from "react";
import moment from 'moment';
import { useDispatch } from "react-redux";
import { adminUpdateProfile } from '../../../actions/admin/adminProfileActions';


const { Option } = Select;

const EditProfile = ()=>{
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { state } = useLocation();
  const updateData = state.update;
  if (updateData.DOJ) {
    updateData.DOJ = moment(updateData.DOJ);
  }
 
    const [form] = Form.useForm();
    const onFinish = async (values) => {
      values.DOJ =  values.DOJ.format('YYYY-MM-DDTHH:mm:ss');

        await dispatch(adminUpdateProfile(values));
        navigate('/admin/profileList')
      };
      const [updateUser,setUpdateUser] = useState(updateData);

        return (
            <>
            <Form
      layout="vertical"
      onFinish={onFinish}
      initialValues={updateUser}
    >
      <Form.Item
        name="USER_ID"
        label="User ID"
        rules={[{ required: true, message: 'Please enter User ID' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item name="_id">
      <Input  type="hidden" />
      </Form.Item>
      <Form.Item
        name="PROFILE_ID"
        label="Profile ID"
        rules={[{ required: true, message: 'Please enter Profile ID' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="USER_NAME"
        label="User Name"
        rules={[{ required: true, message: 'Please enter User Name' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="ACTIVE"
        label="Active"
        valuePropName="checked"
      >
        <Switch />
      </Form.Item>
{/* 
      <Form.Item
        name="SUBJECT_ID"
        label="Subject ID"
        rules={[{ required: true, message: 'Please select Subject ID' }]}
      >
        <Select>
          <Option value={1}>Subject 1</Option>
          <Option value={2}>Subject 2</Option>
          
        </Select>
      </Form.Item> */}

      <Form.Item
        name="CENTER"
        label="Center"
        rules={[{ required: true, message: 'Please enter Center' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="DOJ"
        label="Date of Joining"
        rules={[{ required: true, message: 'Please select Date of Joining' }]}
      >
        <DatePicker showTime = {{format:'HH:mm'}} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">Submit</Button>
      </Form.Item>
    </Form>
            </>
        )

}

export default EditProfile;