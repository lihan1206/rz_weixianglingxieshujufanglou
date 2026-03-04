import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Space, App } from 'antd';
import { UserOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import api from '../utils/api';

const { Title, Text, Link } = Typography;

const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setUser, token } = useStore();
    const { message } = App.useApp();

    useEffect(() => {
        if (token) navigate('/');
    }, [token, navigate]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', values);
            setUser(data.user, data.token);
            message.success('登录成功');
            navigate('/');
        } catch (error) {
            // Axios interceptor will show toast
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
            <div className="mb-8 flex flex-col items-center">
                <div className="bg-primary w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 mb-4 animate-bounce" style={{ background: '#1677ff' }}>
                    <SafetyCertificateOutlined style={{ color: '#fff', fontSize: 32 }} />
                </div>
                <Title level={2} className="!mb-1">维响零泄数据防泄漏系统</Title>
                <Text type="secondary text-lg">全方位保护您的企业数据资产</Text>
            </div>

            <Card className="w-full max-w-[420px] shadow-2xl rounded-3xl border-none">
                <Title level={4} className="!mb-6 text-center">用户登录</Title>
                <Form
                    name="login"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    layout="vertical"
                    size="large"
                    className="mt-4"
                >
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: '请输入用户名' }]}
                    >
                        <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="用户名 (admin / security)" />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: '请输入密码' }]}
                    >
                        <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="密码 (123456)" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading} className="h-12 text-lg rounded-xl mt-2 font-bold shadow-lg shadow-blue-100">
                            立即登录
                        </Button>
                    </Form.Item>
                </Form>

                <div className="text-center mt-6">
                    <Space direction="vertical" size={2}>
                        <Text type="secondary text-xs">默认账号: admin / 123456</Text>
                    </Space>
                </div>
            </Card>
        </div>
    );
};

export default Login;
