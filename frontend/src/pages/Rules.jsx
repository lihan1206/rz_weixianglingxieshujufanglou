import React, { useState, useEffect } from 'react';
import { Table, Button, Card, Space, Modal, Form, Input, Select, Tag, App, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined, ExclamationCircleFilled } from '@ant-design/icons';
import api from '../utils/api';

const { confirm } = Modal;
const { Title, Text } = Typography;

const Rules = () => {
    const [rules, setRules] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const fetchRules = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/rules');
            setRules(data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRules();
    }, []);

    const showDeleteConfirm = (id, name) => {
        confirm({
            title: '确认删除此规则吗？',
            icon: <ExclamationCircleFilled className="text-red-500" />,
            content: `删除 “${name}” 规则后，系统将停止对相关敏感数据的实时识别与拦截。此操作不可撤销。`,
            okText: '确认删除',
            okType: 'danger',
            cancelText: '取消',
            centered: true,
            onOk: async () => {
                try {
                    await api.delete(`/rules/${id}`);
                    message.success('规则已删除');
                    fetchRules();
                } catch (error) { }
            },
        });
    };

    const handleAdd = async (values) => {
        try {
            await api.post('/rules', values);
            message.success('新规则已添加');
            setIsModalOpen(false);
            form.resetFields();
            fetchRules();
        } catch (error) { }
    };

    const columns = [
        { title: '规则名称', dataIndex: 'name', key: 'name', render: (text) => <Text strong>{text}</Text> },
        { title: '类型', dataIndex: 'type', key: 'type', render: (type) => <Tag color="blue">{type}</Tag> },
        { title: '匹配模式', dataIndex: 'pattern', key: 'pattern', render: (p) => <code>{p}</code> },
        { title: '描述', dataIndex: 'description', key: 'description' },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        danger
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => showDeleteConfirm(record.id, record.name)}
                    >
                        删除
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <Space direction="vertical" size="large" className="w-full">
            <div className="flex justify-between items-center">
                <Title level={3} className="!mb-0">敏感数据识别规则</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)} size="large">
                    添加规则
                </Button>
            </div>

            <Card className="rounded-2xl border-none shadow-sm overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={rules}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            <Modal
                title="添加敏感数据规则"
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                centered
                destroyOnClose
            >
                <Form form={form} layout="vertical" onFinish={handleAdd} className="mt-4">
                    <Form.Item name="name" label="规则名称" rules={[{ required: true }]}>
                        <Input placeholder="例如：电子邮箱识别" />
                    </Form.Item>
                    <Form.Item name="type" label="识别类型" rules={[{ required: true }]}>
                        <Select placeholder="选择识别类型">
                            <Select.Option value="REGEX">正则表达式</Select.Option>
                            <Select.Option value="KEYWORD">关键词列表</Select.Option>
                            <Select.Option value="NLP">深度搜索模块</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="pattern" label="匹配模式/正则" rules={[{ required: true }]}>
                        <Input placeholder="输入正则或匹配逻辑" />
                    </Form.Item>
                    <Form.Item name="description" label="详细描述">
                        <Input.TextArea rows={3} placeholder="简述该规则的作用范围" />
                    </Form.Item>
                    <Form.Item className="mb-0 text-right">
                        <Space>
                            <Button onClick={() => setIsModalOpen(false)}>取消</Button>
                            <Button type="primary" htmlType="submit">保存规则</Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>
        </Space>
    );
};

export default Rules;
