import type { ProColumns } from '@ant-design/pro-components';
import { ProCard, ProTable } from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { Space, Tabs, Tag, Typography } from 'antd';
import { api } from '../api/mockApi';
import { roleLabels } from '../data/mockData';
import type { User } from '../types/domain';

type RoleRow = {
  key: string;
  label: string;
  userCount: number;
  permissions: string[];
};

type ConfigRow = {
  key: string;
  name: string;
  value: string;
};

export function SystemPage() {
  const { data, isLoading } = useQuery({ queryKey: ['system'], queryFn: api.system });

  const userColumns: ProColumns<User>[] = [
    { title: '姓名', dataIndex: 'name' },
    { title: '账号', dataIndex: 'account' },
    { title: '角色', dataIndex: 'role', render: (_, row) => roleLabels[row.role] },
    { title: '数据范围', dataIndex: 'companyScope', render: (_, row) => row.companyScope.join(', ') },
    { title: '最近登录', dataIndex: 'lastLogin' },
  ];

  const roleColumns: ProColumns<RoleRow>[] = [
    { title: '角色', dataIndex: 'label' },
    { title: '用户数', dataIndex: 'userCount' },
    {
      title: '权限',
      dataIndex: 'permissions',
      render: (_, row) => (
        <Space wrap>
          {row.permissions.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </Space>
      ),
    },
  ];

  const configColumns: ProColumns<ConfigRow>[] = [
    { title: '配置项', dataIndex: 'name' },
    { title: 'Key', dataIndex: 'key', copyable: true },
    { title: '当前值', dataIndex: 'value' },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>系统管理</Typography.Title>
          <Typography.Text type="secondary">演示 RBAC 用户、角色权限和平台参数配置。</Typography.Text>
        </div>
      </div>
      <ProCard bordered>
        <Tabs
          items={[
            {
              key: 'users',
              label: '用户',
              children: (
                <ProTable<User>
                  rowKey="id"
                  columns={userColumns}
                  loading={isLoading}
                  dataSource={data?.users ?? []}
                  search={false}
                  options={false}
                />
              ),
            },
            {
              key: 'roles',
              label: '角色权限',
              children: (
                <ProTable<RoleRow>
                  rowKey="key"
                  columns={roleColumns}
                  loading={isLoading}
                  dataSource={data?.roles ?? []}
                  search={false}
                  options={false}
                />
              ),
            },
            {
              key: 'configs',
              label: '参数配置',
              children: (
                <ProTable<ConfigRow>
                  rowKey="key"
                  columns={configColumns}
                  loading={isLoading}
                  dataSource={data?.configs ?? []}
                  search={false}
                  options={false}
                />
              ),
            },
          ]}
        />
      </ProCard>
    </Space>
  );
}
