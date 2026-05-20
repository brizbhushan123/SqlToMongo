import React, { useState, useEffect } from "react";
import {
  Table,
  Space,
  Tooltip,
  Button,
  Modal,
  Form,
  Input,
  Select,Popconfirm
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  SaveOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  getSubject,
  addSubject,
  editSubject,
  deleteSubect
} from "../../../actions/admin/subjectAction";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

const SubjectCompo = () => {
  const [dataSource, setDataSource] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEdit,setEdit] = useState(false)
  const [form] = Form.useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const data = useSelector((state) => state.subject.rows);
  const clientId = useSelector((state) => state.authentication.profile.id);

  useEffect(() => {
    const values = {
      limit: 10,
      page: 0,
      search: "",
      subjectName: "",
    };
    dispatch(getSubject(values));
  }, [dispatch]);

  useEffect(() => {
    setDataSource(data);
  }, [data]);

  const handleEdit = (record) => {
    setEdit(true)
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };


  const handleDelete = (record) => {
    const id = record._id;
    dispatch(deleteSubect(id));
    const values = {
      limit: 10,
      page: 0,
      search: "",
      subjectName: "",
    };
     dispatch(getSubject(values))

    
    // setDataSource(dataSource.filter((item) => item.id !== record.id));
  };

  const showModal = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newData = {
        id: Date.now(), // Temporary ID for frontend use
        ...values,
      };
      
    if(isEdit){
      dispatch(editSubject(newData));
      dispatch(getSubject(values));

    }else{
      dispatch(addSubject(newData));
      setDataSource([...dataSource, newData]);
    }
    setEdit(false)
     
      setIsModalVisible(false);
      form.resetFields();
    }).catch(errorInfo => {
      console.log('Validation Failed:', errorInfo);
    });
  };

  const columns = [
    {
      title: "Subject Name",
      dataIndex: "subjectName",
      key: "subjectName",
    },
    {
      title: "Level",
      dataIndex: "level",
      key: "level",
    },
    // {
    //   // title: "Status",
    //   dataIndex: "isActive",
    //   key: "isActive",
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Edit" key="edit">
            <EditOutlined
              onClick={() => handleEdit(record)}
              style={{ color: "#1890ff" }}
            />
          </Tooltip>
              <Popconfirm title="Are you sure?" onConfirm={() => handleDelete(record)}>
                    <Button type="danger" style={{ color: "#ff4d4f" }} icon={<DeleteOutlined />}>
                    </Button>
              </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search Subject"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button type="primary" onClick={showModal} icon={<PlusOutlined />}>
          Add Subject
        </Button>
      </Space>
      <Table
        dataSource={dataSource}
        columns={columns}
        rowKey="_id"
      />
      <Modal
        title="Add / Edit Subject"
        open={isModalVisible}
        onOk={handleAdd}
        onCancel={() => setIsModalVisible(false)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Subject Name"
            name="subjectName"
            rules={[
              { required: true, message: "Please input subject name!" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Level"
            name="level"
            rules={[{ required: true, message: "Please select level!" }]}
          >
            <Select placeholder="Select level">
              <Option value="beginner">Beginner</Option>
              <Option value="intermediate">Intermediate</Option>
              <Option value="advanced">Advanced</Option>
            </Select>
          </Form.Item>

          <Form.Item name="clientId"  hidden>
            <Input />
          </Form.Item>
          { setEdit && (
            <Form.Item name="_id" hidden>
                      <Input />
                    </Form.Item>
          )
          }
          

        </Form>
      </Modal>
    </>
  );
};

export default SubjectCompo;
