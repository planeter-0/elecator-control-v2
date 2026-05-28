import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Space, Tag, Typography } from 'antd';
import { api } from '../api/mockApi';
import { BoolTag } from '../components/StatusTag';
import type { Robot } from '../types/domain';

const tokenColor: Record<Robot['tokenStatus'], string> = {
  valid: 'green',
  expired: 'red',
  missing: 'default',
};

const tokenText: Record<Robot['tokenStatus'], string> = {
  valid: '有效',
  expired: '过期',
  missing: '未生成',
};

export function RobotsPage() {
  const columns: ProColumns<Robot>[] = [
    { title: '机器人名称', dataIndex: 'clientName' },
    { title: '所属开发者', dataIndex: 'developerId', render: (_, row) => api.helpers.developerName(row.developerId) },
    { title: 'MAC 地址', dataIndex: 'mac', copyable: true },
    { title: 'Open ID', dataIndex: 'openId', copyable: true },
    { title: '状态', dataIndex: 'enabled', render: (_, row) => <BoolTag value={row.enabled} /> },
    {
      title: 'Token',
      dataIndex: 'tokenStatus',
      valueType: 'select',
      valueEnum: { valid: { text: '有效' }, expired: { text: '过期' }, missing: { text: '未生成' } },
      render: (_, row) => <Tag color={tokenColor[row.tokenStatus]}>{tokenText[row.tokenStatus]}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', search: false },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>机器人管理</Typography.Title>
          <Typography.Text type="secondary">维护机器人客户端、授权 token 状态和通行接入信息。</Typography.Text>
        </div>
      </div>
      <ProTable<Robot>
        rowKey="id"
        columns={columns}
        request={async (params) => {
          const data = await api.robots({ keyword: params.clientName as string | undefined });
          return { data, success: true, total: data.length };
        }}
        search={{ labelWidth: 'auto' }}
      />
    </Space>
  );
}
