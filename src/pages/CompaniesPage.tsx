import { PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProDescriptions, ProTable } from '@ant-design/pro-components';
import { Button, Drawer, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/mockApi';
import { PermissionGate } from '../components/PermissionGate';
import type { Company } from '../types/domain';

const typeText: Record<Company['type'], string> = {
  hotel: '酒店',
  office: '写字楼',
  community: '社区',
  hospital: '医院',
};

export function CompaniesPage() {
  const [current, setCurrent] = useState<Company | null>(null);

  const columns: ProColumns<Company>[] = [
    { title: '场所名称', dataIndex: 'name', copyable: true },
    { title: '场所编码', dataIndex: 'code', copyable: true },
    {
      title: '类型',
      dataIndex: 'type',
      valueType: 'select',
      valueEnum: {
        hotel: { text: '酒店' },
        office: { text: '写字楼' },
        community: { text: '社区' },
        hospital: { text: '医院' },
      },
      render: (_, row) => typeText[row.type],
    },
    { title: '所在区域', dataIndex: 'region', search: false },
    {
      title: '在线电梯',
      search: false,
      render: (_, row) => `${row.onlineCount}/${row.elevatorCount}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      valueType: 'select',
      valueEnum: { active: { text: '运营中' }, paused: { text: '暂停' } },
      render: (_, row) => <Tag color={row.status === 'active' ? 'green' : 'orange'}>{row.status === 'active' ? '运营中' : '暂停'}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', search: false },
    {
      title: '操作',
      valueType: 'option',
      render: (_, row) => [
        <a key="detail" onClick={() => setCurrent(row)}>
          详情
        </a>,
        <Link key="elevators" to={`/elevators?companyCode=${row.code}`}>
          电梯
        </Link>,
        <PermissionGate key="edit" permission="company.update">
          <a onClick={() => message.success('演示：已打开编辑抽屉')}>编辑</a>
        </PermissionGate>,
      ],
    },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>场所管理</Typography.Title>
          <Typography.Text type="secondary">多租户场所档案、区域信息、电梯绑定和数据权限范围。</Typography.Text>
        </div>
      </div>
      <ProTable<Company>
        rowKey="id"
        columns={columns}
        request={async (params) => {
          const data = await api.companies({
            keyword: params.name as string | undefined,
            status: params.status as Company['status'] | undefined,
          });
          return { data, success: true, total: data.length };
        }}
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 8 }}
        toolbar={{
          actions: [
            <PermissionGate key="create" permission="company.create">
              <Button type="primary" icon={<PlusOutlined />} onClick={() => message.success('演示：已创建一个待补全场所')}>
                新建场所
              </Button>
            </PermissionGate>,
          ],
        }}
      />

      <Drawer open={!!current} title="场所详情" width={520} onClose={() => setCurrent(null)}>
        {current && (
          <ProDescriptions column={1} dataSource={current}>
            <ProDescriptions.Item label="场所名称" dataIndex="name" />
            <ProDescriptions.Item label="场所编码" dataIndex="code" />
            <ProDescriptions.Item label="类型">{typeText[current.type]}</ProDescriptions.Item>
            <ProDescriptions.Item label="地址">{`${current.region} ${current.address}`}</ProDescriptions.Item>
            <ProDescriptions.Item label="联系人">{`${current.contact} ${current.phone}`}</ProDescriptions.Item>
            <ProDescriptions.Item label="电梯在线">{`${current.onlineCount}/${current.elevatorCount}`}</ProDescriptions.Item>
          </ProDescriptions>
        )}
      </Drawer>
    </Space>
  );
}
