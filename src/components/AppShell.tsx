import {
  ApartmentOutlined,
  ApiOutlined,
  BankOutlined,
  ControlOutlined,
  DashboardOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  RobotOutlined,
  SettingOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Avatar, Button, Dropdown, Layout, Menu, Space, Typography } from 'antd';
import type { MenuProps } from 'antd';
import { useMemo, useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { menuItems } from '../data/mockData';
import { useAuthStore } from '../store/authStore';

const { Header, Sider, Content } = Layout;

const iconMap: Record<string, React.ReactNode> = {
  dashboard: <DashboardOutlined />,
  companies: <BankOutlined />,
  elevators: <ApartmentOutlined />,
  iot: <ApiOutlined />,
  developers: <TeamOutlined />,
  robots: <RobotOutlined />,
  system: <SettingOutlined />,
};

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const allowedMenus = useMemo(
    () => menuItems.filter((item) => user?.permissions.includes(item.permission)),
    [user],
  );

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const menu: MenuProps['items'] = allowedMenus.map((item) => ({
    key: item.path,
    icon: iconMap[item.key] ?? <ControlOutlined />,
    label: <Link to={item.path}>{item.label}</Link>,
  }));

  const activeKey =
    allowedMenus
      .map((item) => item.path)
      .sort((a, b) => b.length - a.length)
      .find((path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path))) ??
    '/';

  return (
    <Layout className="app-shell">
      <Sider className="app-sider" width={248} collapsed={collapsed} trigger={null}>
        <div className="brand">
          <div className="brand-mark">EC</div>
          {!collapsed && (
            <div>
              <Typography.Text strong>梯控云管 v2</Typography.Text>
              <span>IoT Operations</span>
            </div>
          )}
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[activeKey]} items={menu} />
      </Sider>
      <Layout>
        <Header className="app-header">
          <Space>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((value) => !value)}
            />
            <Typography.Text className="header-title">梯控设备运营管理平台</Typography.Text>
          </Space>
          <Dropdown
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: '退出登录',
                  onClick: () => {
                    logout();
                    navigate('/login');
                  },
                },
              ],
            }}
          >
            <Space className="user-entry">
              <Avatar>{user.name.slice(0, 1)}</Avatar>
              <span>{user.name}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content className="app-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
