import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Typography, Space, List, Tag } from 'antd';
import {
    BarChartOutlined,
    SafetyCertificateOutlined,
    AlertOutlined,
    ThunderboltOutlined
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import api from '../utils/api';

const { Title, Text } = Typography;

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        api.get('/logs').then(res => setLogs(res.data));
        api.get('/alerts').then(res => setAlerts(res.data));
    }, []);

    const chartOption = {
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
        yAxis: { type: 'value' },
        series: [
            {
                name: '敏感行为拦截',
                type: 'line',
                smooth: true,
                data: [120, 132, 101, 134, 90, 230, 210],
                itemStyle: { color: '#1677ff' },
                areaStyle: {
                    color: {
                        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [{ offset: 0, color: 'rgba(22, 119, 255, 0.3)' }, { offset: 1, color: 'rgba(22, 119, 255, 0)' }]
                    }
                }
            }
        ]
    };

    const pieOption = {
        tooltip: { trigger: 'item' },
        series: [
            {
                name: '风险类型',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
                label: { show: false },
                data: [
                    { value: 1048, name: '身份证号' },
                    { value: 735, name: '手机号' },
                    { value: 580, name: '银行卡号' },
                    { value: 484, name: '内部文档' }
                ]
            }
        ]
    };

    return (
        <Space direction="vertical" size="large" className="w-full">
            <Title level={3} className="!mb-0">安全仪表盘</Title>

            <Row gutter={[16, 16]}>
                <Col span={6}>
                    <Card bordered={false} className="shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                        <Statistic title="今日拦截次数" value={42} prefix={<SafetyCertificateOutlined className="text-blue-500" />} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false} className="shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                        <Statistic title="待处理告警" value={12} valueStyle={{ color: '#cf1322' }} prefix={<AlertOutlined />} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false} className="shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                        <Statistic title="实时在研规则" value={8} prefix={<BarChartOutlined />} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card bordered={false} className="shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                        <Statistic title="终端连接数" value={256} prefix={<ThunderboltOutlined className="text-yellow-500" />} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col span={16}>
                    <Card title="拦截行为趋势 (7日)" bordered={false} className="shadow-sm rounded-2xl h-full">
                        <ReactECharts option={chartOption} style={{ height: '300px' }} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card title="风险分布" bordered={false} className="shadow-sm rounded-2xl h-full">
                        <ReactECharts option={pieOption} style={{ height: '300px' }} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col span={24}>
                    <Card title="近期发现的安全规则触发" bordered={false} className="shadow-sm rounded-2xl">
                        <List
                            itemLayout="horizontal"
                            dataSource={alerts}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={<AlertOutlined className="text-red-500 text-xl" />}
                                        title={<Space><Text strong>触发规则 {item.policy_id}</Text><Tag color="red">高危风险</Tag></Space>}
                                        description={item.event_details}
                                    />
                                    <div><Text type="secondary">{new Date(item.event_time).toLocaleString()}</Text></div>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </Space>
    );
};

export default Dashboard;
