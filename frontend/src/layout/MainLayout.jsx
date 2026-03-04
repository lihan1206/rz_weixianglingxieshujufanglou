import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Space, Typography } from 'antd';
import {
    DashboardOutlined,
    SafetyCertificateOutlined,
    FileSearchOutlined,
    SettingOutlined,
    LogoutOutlined,
    UserOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import useStore from '../store/useStore';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const MainLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useStore();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { key: '/', icon: <DashboardOutlined />, label: '仪表盘' },
        { key: '/rules', icon: <SafetyCertificateOutlined />, label: '敏感规则' },
        { key: '/audit', icon: <FileSearchOutlined />, label: '审计日志' },
        { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
    ];

    const userMenu = {
        items: [
            { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
            { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', onClick: handleLogout },
        ],
    };

    return (
        <Layout className="min-h-screen">
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                theme="light"
                className="shadow-md z-10"
            >
                <div className="h-16 flex items-center justify-center border-b border-gray-100 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-2" style={{ background: '#1677ff' }}>
                        <SafetyCertificateOutlined style={{ color: '#fff', fontSize: 18 }} />
                    </div>
                    {!collapsed && <Title level={5} className="!mb-0 whitespace-nowrap" style={{ color: '#1677ff' }}>维响零泄数据防泄漏系统</Title>}
                </div>
                <Menu
                    theme="light"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={({ key }) => navigate(key)}
                    className="border-none pt-4"
                />
            </Sider>
            <Layout>
                <Header className="bg-white p-0 px-6 flex items-center justify-between shadow-sm z-20">
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: 18, width: 64, height: 64 }}
                    />
                    <Space size="large">
                        <Dropdown menu={userMenu}>
                            <Space className="cursor-pointer hover:bg-gray-50 px-3 py-1 rounded-md transition-colors">
                                <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1677ff' }} />
                                <Text strong>{user?.username || '管理员'}</Text>
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Content className="m-6 bg-transparent overflow-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
