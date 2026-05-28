import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Space, Typography } from 'antd';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/mockApi';
import { ElevatorStatusTag } from '../components/StatusTag';
import type { Elevator } from '../types/domain';

const authTypeText: Record<Elevator['authType'], string> = {
  qr: '二维码',
  nfc: 'NFC',
  robot: '机器人',
  mixed: '混合授权',
};

export function ElevatorsPage() {
  const [searchParams] = useSearchParams();
  const companyCode = searchParams.get('companyCode') ?? undefined;

  const columns: ProColumns<Elevator>[] = [
    { title: '电梯名称', dataIndex: 'name' },
    { title: '所属场所', dataIndex: 'companyCode', render: (_, row) => api.helpers.companyName(row.companyCode) },
    { title: '设备标识码', dataIndex: 'deviceCode', copyable: true },
    { title: '芯片 ID', dataIndex: 'chipId', copyable: true, search: false },
    { title: '楼层范围', search: false, render: (_, row) => `${row.minFloor}F - ${row.maxFloor}F` },
    {
      title: '通行方式',
      dataIndex: 'authType',
      valueType: 'select',
      valueEnum: {
        qr: { text: '二维码' },
        nfc: { text: 'NFC' },
        robot: { text: '机器人' },
        mixed: { text: '混合授权' },
      },
      render: (_, row) => authTypeText[row.authType],
    },
    {
      title: '状态',
      dataIndex: 'currentStatus',
      valueType: 'select',
      valueEnum: {
        online: { text: '在线' },
        offline: { text: '离线' },
        fault: { text: '故障' },
        maintenance: { text: '维保' },
      },
      render: (_, row) => <ElevatorStatusTag status={row.currentStatus} />,
    },
    { title: '最近心跳', dataIndex: 'lastHeartbeat', search: false },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>电梯设备</Typography.Title>
          <Typography.Text type="secondary">统一查看电梯绑定、状态、楼层范围与通行授权策略。</Typography.Text>
        </div>
      </div>
      <ProTable<Elevator>
        rowKey="id"
        columns={columns}
        params={{ companyCode }}
        request={async (params) => {
          const data = await api.elevators({
            keyword: params.name as string | undefined,
            companyCode,
            status: params.currentStatus as Elevator['currentStatus'] | undefined,
          });
          return { data, success: true, total: data.length };
        }}
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 8 }}
      />
    </Space>
  );
}
