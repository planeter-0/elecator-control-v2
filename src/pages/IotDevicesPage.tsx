import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Progress, Space, Tag, Typography } from 'antd';
import { Link } from 'react-router-dom';
import { api } from '../api/mockApi';
import type { IotDevice } from '../types/domain';

export function IotDevicesPage() {
  const columns: ProColumns<IotDevice>[] = [
    { title: '设备名称', dataIndex: 'deviceName' },
    { title: '设备标识码', dataIndex: 'nodeId', copyable: true },
    { title: '华为设备 ID', dataIndex: 'deviceId', copyable: true, search: false, ellipsis: true },
    { title: '资源空间', dataIndex: 'appName', valueType: 'select', valueEnum: { LiftCtrlProduction: { text: 'LiftCtrlProduction' }, LiftCtrlTrial: { text: 'LiftCtrlTrial' } } },
    {
      title: '连接状态',
      dataIndex: 'online',
      valueType: 'select',
      valueEnum: { true: { text: '在线' }, false: { text: '离线' } },
      render: (_, row) => <Tag color={row.online ? 'green' : 'default'}>{row.online ? '在线' : '离线'}</Tag>,
    },
    { title: '固件', dataIndex: 'firmware', search: false },
    { title: '信号', dataIndex: 'signal', search: false, render: (_, row) => <Progress percent={row.signal} size="small" /> },
    { title: '最近上报', dataIndex: 'lastReportedAt', search: false },
    {
      title: '操作',
      valueType: 'option',
      render: (_, row) => [
        <Link key="detail" to={`/iot/devices/${row.id}`}>
          设备影子
        </Link>,
      ],
    },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>IoT 设备运维</Typography.Title>
          <Typography.Text type="secondary">聚合华为 IoTDA 设备、在线状态、固件版本和影子配置入口。</Typography.Text>
        </div>
      </div>
      <ProTable<IotDevice>
        rowKey="id"
        columns={columns}
        request={async (params) => {
          const online = params.online === undefined ? undefined : params.online === 'true';
          const data = await api.iotDevices({ keyword: params.deviceName as string | undefined, online });
          return { data, success: true, total: data.length };
        }}
        search={{ labelWidth: 'auto' }}
        pagination={{ pageSize: 8 }}
      />
    </Space>
  );
}
