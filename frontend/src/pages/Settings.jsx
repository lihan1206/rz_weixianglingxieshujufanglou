import React from 'react';
import { Card, Form, Input, Button, Space, Typography, Divider, Switch, Select, App } from 'antd';
import { SaveOutlined, KeyOutlined, BellOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Settings = () => {
    const { message } = App.useApp();

    const handleSave = () => {
        message.success('设置已保存');
    };

    return (
        <Space direction="vertical" size="large" className="w-full">
            <Title level={3} className="!mb-0">系统设置</Title>

            <Card
                title={<Space><KeyOutlined /><span>安全策略配置</span></Space>}
                bordered={false}
                className="shadow-sm rounded-2xl"
            >
                <Form layout="vertical" onFinish={handleSave}>
                    <Form.Item label="登录失败锁定次数" name="maxFailedLogins" initialValue="5">
                        <Input type="number" suffix="次" style={{ width: 200 }} />
                    </Form.Item>
                    <Form.Item label="会话超时时间" name="sessionTimeout" initialValue="30">
                        <Input type="number" suffix="分钟" style={{ width: 200 }} />
                    </Form.Item>
                    <Form.Item label="数据传输加密级别" name="encryptionLevel" initialValue="AES256">
                        <Select style={{ width: 200 }}>
                            <Select.Option value="AES128">AES-128</Select.Option>
                            <Select.Option value="AES256">AES-256（推荐）</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item label="启用实时防护" name="realtimeProtection" valuePropName="checked" initialValue={true}>
                        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                    </Form.Item>
                    <Divider />
                    <Form.Item>
                        <Button type="primary" icon={<SaveOutlined />} htmlType="submit">
                            保存设置
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Card
                title={<Space><BellOutlined /><span>告警通知配置</span></Space>}
                bordered={false}
                className="shadow-sm rounded-2xl"
            >
                <Form layout="vertical" onFinish={handleSave}>
                    <Form.Item label="告警接收邮箱" name="alertEmail">
                        <Input placeholder="security@example.com" />
                    </Form.Item>
                    <Form.Item label="企业微信 Webhook" name="wxWebhook">
                        <Input placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/..." />
                    </Form.Item>
                    <Form.Item label="启用邮件通知" name="emailEnabled" valuePropName="checked" initialValue={true}>
                        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                    </Form.Item>
                    <Form.Item label="启用企业微信通知" name="wxEnabled" valuePropName="checked" initialValue={false}>
                        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                    </Form.Item>
                    <Divider />
                    <Form.Item>
                        <Button type="primary" icon={<SaveOutlined />} htmlType="submit">
                            保存通知设置
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </Space>
    );
};

export default Settings;
