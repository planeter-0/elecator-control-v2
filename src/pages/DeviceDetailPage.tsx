import { ArrowLeftOutlined, CloudSyncOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProCard, ProDescriptions, ProTable } from '@ant-design/pro-components';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Form, Input, Modal, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/mockApi';
import { PermissionGate } from '../components/PermissionGate';
import type { ShadowProperty } from '../types/domain';

export function DeviceDetailPage() {
  const { id = '' } = useParams();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<ShadowProperty | null>(null);
  const [form] = Form.useForm<{ desired: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ['iot-device', id],
    queryFn: () => api.iotDevice(id),
  });

  const mutation = useMutation({
    mutationFn: (payload: { shadowId: string; desired: string }) =>
      api.updateShadow(id, payload.shadowId, payload.desired),
    onSuccess: async () => {
      message.success('期望值已写入设备影子');
      setEditing(null);
      await queryClient.invalidateQueries({ queryKey: ['iot-device', id] });
    },
  });

  const columns: ProColumns<ShadowProperty>[] = [
    { title: '服务', dataIndex: 'service', width: 180 },
    { title: '属性', dataIndex: 'attr', copyable: true },
    {
      title: '上报值',
      dataIndex: 'reported',
      ellipsis: true,
      render: (_, row) => <code className="json-cell">{row.reported}</code>,
    },
    {
      title: '期望值',
      dataIndex: 'desired',
      ellipsis: true,
      render: (_, row) => <code className="json-cell">{row.desired}</code>,
    },
    {
      title: '同步状态',
      search: false,
      render: (_, row) => {
        const synced = api.helpers.shadowDiff(row) === 'synced';
        return <Tag color={synced ? 'green' : 'orange'}>{synced ? '已同步' : '待下发'}</Tag>;
      },
    },
    { title: '更新时间', dataIndex: 'updatedAt', search: false },
    {
      title: '操作',
      valueType: 'option',
      render: (_, row) => [
        <PermissionGate key="update" permission="iot.shadow.update">
          <a
            onClick={() => {
              setEditing(row);
              form.setFieldsValue({ desired: row.desired });
            }}
          >
            修改期望值
          </a>
        </PermissionGate>,
      ],
    },
  ];

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>设备影子详情</Typography.Title>
          <Typography.Text type="secondary">对比 reported / desired 属性，模拟设备配置下发和同步状态。</Typography.Text>
        </div>
        <Link to="/iot/devices">
          <Button icon={<ArrowLeftOutlined />}>返回设备列表</Button>
        </Link>
      </div>

      <ProCard bordered loading={isLoading}>
        <ProDescriptions column={3} dataSource={data}>
          <ProDescriptions.Item label="设备名称" dataIndex="deviceName" />
          <ProDescriptions.Item label="设备标识码" dataIndex="nodeId" />
          <ProDescriptions.Item label="所属电梯">{data ? api.helpers.elevatorName(data.elevatorId) : '-'}</ProDescriptions.Item>
          <ProDescriptions.Item label="资源空间" dataIndex="appName" />
          <ProDescriptions.Item label="固件版本" dataIndex="firmware" />
          <ProDescriptions.Item label="最近上报" dataIndex="lastReportedAt" />
        </ProDescriptions>
      </ProCard>

      <ProTable<ShadowProperty>
        rowKey="id"
        columns={columns}
        loading={isLoading}
        search={false}
        options={false}
        dataSource={data?.shadow ?? []}
        pagination={false}
        headerTitle={
          <Space>
            <CloudSyncOutlined />
            <span>LiftCtrlService</span>
          </Space>
        }
      />

      <Modal
        title={`修改期望值 - ${editing?.attr ?? ''}`}
        open={!!editing}
        confirmLoading={mutation.isPending}
        onCancel={() => setEditing(null)}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => {
            if (!editing) return;
            try {
              const value = values.desired.trim();
              if (value.startsWith('{') || value.startsWith('[')) JSON.parse(value);
              mutation.mutate({ shadowId: editing.id, desired: value });
            } catch {
              message.error('JSON 格式不正确');
            }
          }}
        >
          <Form.Item label="当前上报值">
            <Input.TextArea value={editing?.reported} rows={3} disabled />
          </Form.Item>
          <Form.Item name="desired" label="期望值" rules={[{ required: true, message: '请输入期望值' }]}>
            <Input.TextArea rows={5} />
          </Form.Item>
        </Form>
      </Modal>
    </Space>
  );
}
