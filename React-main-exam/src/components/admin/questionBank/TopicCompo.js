import React, { useEffect, useState } from 'react';
import {
  Table,
  Select,
  Input,
  Button,
  Space,
  Popconfirm,
  message,
  Modal,
  Form,
} from 'antd';
import {
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { getSubject } from '../../../actions/admin/subjectAction';

const { Option } = Select;

const TopicCompo = () => {
  const [subject, setSubject] = useState(null);
  const [topics, setTopics] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newSubTopics, setNewSubTopics] = useState({});
  const [dataStore, setDataStore] = useState({});
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTopicKey, setSelectedTopicKey] = useState(null);
  const [isForSubTopic, setIsForSubTopic] = useState(false);
  const [questionType, setQuestionType] = useState('');
  const [options, setOptions] = useState([]);
  const [questionText, setQuestionText] = useState('');

  const dispatch = useDispatch();
  const subjectList = useSelector((state) => state.subject.rows);

  useEffect(() => {
    dispatch(getSubject({ limit: 100, page: 0, search: '', subjectName: '' }));
  }, [dispatch]);

  const handleSubjectChange = (value) => {
    setSubject(value);
    setTopics(dataStore[value] || []);
    setSearchText('');
  };

  const handleDelete = (key) => {
    const updated = topics.filter((item) => item.key !== key);
    setTopics(updated);
    setDataStore({ ...dataStore, [subject]: updated });
    message.success('Topic deleted');
  };

  const handleSubTopicDelete = (topicKey, subKey) => {
    const updated = topics.map((topic) => {
      if (topic.key === topicKey) {
        return {
          ...topic,
          subTopics: (topic.subTopics || []).filter((s) => s.key !== subKey),
        };
      }
      return topic;
    });
    setTopics(updated);
    setDataStore({ ...dataStore, [subject]: updated });
    message.success('Sub-topic deleted');
  };

  const handleAdd = () => {
    if (!newTopic) return;
    const key = String(Date.now());
    const updated = [...topics, { key, name: newTopic, subTopics: [] }];
    setTopics(updated);
    setDataStore({ ...dataStore, [subject]: updated });
    setNewTopic('');
    message.success('Topic added');
  };

  const handleSubTopicAdd = (topicKey) => {
    const name = newSubTopics[topicKey];
    if (!name) return;

    const updated = topics.map((topic) => {
      if (topic.key === topicKey) {
        const subKey = `${topicKey}-${Date.now()}`;
        const updatedSubs = [...(topic.subTopics || []), { key: subKey, name }];
        return { ...topic, subTopics: updatedSubs };
      }
      return topic;
    });

    setTopics(updated);
    setDataStore({ ...dataStore, [subject]: updated });
    setNewSubTopics({ ...newSubTopics, [topicKey]: '' });
    message.success('Sub-topic added');
  };

  const handleAddQuestion = (key, isSubTopic = false) => {
    setSelectedTopicKey(key);
    setIsForSubTopic(isSubTopic);
    setQuestionType('');
    setOptions([]);
    setQuestionText('');
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    if (!questionType || !questionText.trim()) {
      message.error('Please enter question type and question text');
      return;
    }

    const newQuestion = {
      key: `${selectedTopicKey}-q-${Date.now()}`,
      type: questionType,
      question: questionText.trim(),
      options: questionType !== 'subjective' ? options.filter(Boolean) : [],
    };

    const updated = topics.map((topic) => {
      if (isForSubTopic) {
        const updatedSubs = (topic.subTopics || []).map((sub) => {
          if (sub.key === selectedTopicKey) {
            const questions = sub.questions || [];
            return { ...sub, questions: [...questions, newQuestion] };
          }
          return sub;
        });
        return { ...topic, subTopics: updatedSubs };
      } else {
        if (topic.key === selectedTopicKey) {
          const questions = topic.questions || [];
          return { ...topic, questions: [...questions, newQuestion] };
        }
        return topic;
      }
    });

    setTopics(updated);
    setDataStore({ ...dataStore, [subject]: updated });
    setIsModalVisible(false);
    message.success('Question added');
  };

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const getDynamicOptionInputs = () => {
    let count = 4;
    if (questionType === 'boolean') count = 2;
    if (questionType === 'match') count = 4;

    const inputs = [];
    for (let i = 0; i < count; i++) {
      inputs.push(
        <Input
          key={i}
          value={options[i] || ''}
          onChange={(e) => handleOptionChange(i, e.target.value)}
          placeholder={`Option ${i + 1}`}
          style={{ marginBottom: 8 }}
        />
      );
    }
    return inputs;
  };

  const filteredTopics = topics.filter((topic) =>
    topic.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const expandedRowRender = (topic) => {
    const columns = [
      {
        title: 'Sub-Topic',
        dataIndex: 'name',
        key: 'name',
      },
      {
        title: 'Action',
        key: 'action',
        render: (_, record) => (
          <Space>
            <Popconfirm
              title="Delete this sub-topic?"
              onConfirm={() => handleSubTopicDelete(topic.key, record.key)}
            >
              <Button type="text" icon={<DeleteOutlined />} danger />
            </Popconfirm>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => handleAddQuestion(record.key, true)}
            >
              Add Question
            </Button>
          </Space>
        ),
      },
    ];

    return (
      <>
        <Table
          columns={columns}
          dataSource={topic.subTopics || []}
          pagination={false}
          rowKey="key"
        />
        <Space style={{ marginTop: 10 }}>
          <Input
            placeholder="New Sub-topic"
            value={newSubTopics[topic.key] || ''}
            onChange={(e) =>
              setNewSubTopics({ ...newSubTopics, [topic.key]: e.target.value })
            }
            style={{ width: 200 }}
          />
          <Button
            icon={<PlusOutlined />}
            type="dashed"
            onClick={() => handleSubTopicAdd(topic.key)}
          >
            Add Sub-topic
          </Button>
        </Space>
      </>
    );
  };

  const columns = [
    {
      title: 'Topic Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="Are you sure to delete?"
            onConfirm={() => handleDelete(record.key)}
          >
            <Button type="text" icon={<DeleteOutlined />} danger />
          </Popconfirm>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleAddQuestion(record.key, false)}
          >
            Add Question
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Space style={{ marginBottom: 16 }} wrap>
        <Select
          placeholder="Select Subject"
          style={{ width: 200 }}
          onChange={handleSubjectChange}
          value={subject}
        >
          {subjectList?.map((subject) => (
            <Option key={subject._id} value={subject._id}>
              {subject.subjectName}
            </Option>
          ))}
        </Select>

        <Input
          placeholder="Search Topic"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 200 }}
          disabled={!subject}
        />

        <Input
          placeholder="New Topic"
          value={newTopic}
          onChange={(e) => setNewTopic(e.target.value)}
          style={{ width: 200 }}
          disabled={!subject}
        />

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
          disabled={!newTopic || !subject}
        >
          Add Topic
        </Button>
      </Space>

      <Table
        columns={columns}
        dataSource={filteredTopics}
        rowKey="key"
        pagination={{ pageSize: 5 }}
        bordered
        expandable={{ expandedRowRender }}
      />

      <Modal
        title="Add Question"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        okButtonProps={{ disabled: !questionType || !questionText.trim() }}
      >
        <Form layout="vertical">
          <Form.Item label="Question Text" required>
            <Input.TextArea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Enter your question"
              rows={3}
            />
          </Form.Item>

          <Form.Item label="Question Type" required>
            <Select
              value={questionType}
              onChange={(val) => {
                setQuestionType(val);
                setOptions([]); // Reset options
              }}
              placeholder="Select question type"
            >
              <Option value="single">Single Choice</Option>
              <Option value="multiple">Multiple Choice</Option>
              <Option value="match">Match Matrix</Option>
              <Option value="boolean">Boolean (True/False)</Option>
              <Option value="subjective">Subjective</Option>
            </Select>
          </Form.Item>

          {questionType !== 'subjective' && questionType && (
            <Form.Item label="Options" required>
              {getDynamicOptionInputs()}
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default TopicCompo;
