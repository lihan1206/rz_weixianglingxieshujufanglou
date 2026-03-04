import React, { useState, useEffect } from 'react';
import { Table, Card, Space, Tag, DatePicker, Input, Button, Typography, Row, Col } from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';
import api from '../utils/api';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Audit = () => {
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        Promise.all([api.get('/logs'), api.get('/alerts')])
            .then(([logsRes, alertsRes]) => {
                setLogs(logsRes.data);
                setAlerts(alertsRes.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const statusTag = (status) => {
        const colors = { pending: 'orange', resolved: 'green', ignored: 'default' };
        const labels = { pending: '待处理', resolved: '已解决', ignored: '已忽略' };
        return <Tag color={colors[status] || 'default'}>{labels[status] || status}</Tag>;
    };

    const alertColumns = [
        { title: '告警ID', dataIndex: 'id', key: 'id', width: 80 },
        { title: '触发策略ID', dataIndex: 'policy_id', key: 'policy_id', width: 120 },
        { title: '用户ID', dataIndex: 'user_id', key: 'user_id', width: 100 },
        { title: '事件详情', dataIndex: 'event_details', key: 'event_details' },
        {
            title: '事件时间', dataIndex: 'event_time', key: 'event_time', width: 180,
            render: t => t ? new Date(t).toLocaleString('zh-CN') : '-'
        },
        {
            title: '状态', dataIndex: 'status', key: 'status', width: 100,
            render: statusTag
        },
    ];

    const exportCSV = () => {
        const headers = ['告警ID', '策略ID', '用户ID', '事件详情', '时间', '状态'];
        const rows = alerts.map(a => [a.id, a.policy_id, a.user_id, a.event_details, a.event_time, a.status]);
        const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `审计报告_${new Date().toLocaleDateString()}.csv`;
        link.click();
    };

    return (
        <Space direction="vertical" size="large" className="w-full">
            <div className="flex justify-between items-center">
                <Title level={3} className="!mb-0">审计日志</Title>
                <Button icon={<DownloadOutlined />} onClick={exportCSV} size="large">
                    导出报告
                </Button>
            </div>

            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Input prefix={<SearchOutlined />} placeholder="搜索事件详情..." allowClear />
                </Col>
                <Col span={12}>
                    <RangePicker className="w-full" placeholder={['开始日期', '结束日期']} />
                </Col>
            </Row>

            <Card title="安全告警记录" bordered={false} className="shadow-sm rounded-2xl">
                <Table
                    columns={alertColumns}
                    dataSource={alerts}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>
        </Space>
    );
};

export default Audit;
