import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Space, Typography } from 'antd';
import { api } from '../api/mockApi';
import { BoolTag } from '../components/StatusTag';
import type { Developer } from '../types/domain';

const typeText: Record<Developer['type'], string> = {
  'device-cloud': '端到云',
  'cloud-cloud': '云到云',
};

export function DevelopersPage() {
  const columns: ProColumns<Developer>[] = [
    { title: '开发者厂商账号', dataIndex: 'username' },
    { title: '手机', dataIndex: 'mobile' },
    {
      title: '类型',
      dataIndex: 'type',
      valueType: 'select',
      valueEnum: { 'device-cloud': { text: '端到云' }, 'cloud-cloud': { text: '云到云' } },
      render: (_, row) => typeText[row.type],
    },
    {
      title: '状态',
      dataIndex: 'active',
      valueType: 'select',
      valueEnum: { true: { text: '启用' }, false: { text: '停用' } },
      render: (_, row) => <BoolTag value={row.active} />,
    },
    { title: '机器人数量', dataIndex: 'robotCount', search: false },
    { title: '创建时间', dataIndex: 'createdAt', search: false },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>开发者管理</Typography.Title>
          <Typography.Text type="secondary">管理第三方厂商接入方式、账号状态和机器人客户端归属。</Typography.Text>
        </div>
      </div>
      <ProTable<Developer>
        rowKey="id"
        columns={columns}
        request={async (params) => {
          const active = params.active === undefined ? undefined : params.active === 'true';
          const data = await api.developers({ keyword: params.username as string | undefined, active });
          return { data, success: true, total: data.length };
        }}
        search={{ labelWidth: 'auto' }}
      />
    </Space>
  );
}
