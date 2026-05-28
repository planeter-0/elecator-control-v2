import {
  AlertOutlined,
  ApartmentOutlined,
  BankOutlined,
  CloudServerOutlined,
  RobotOutlined,
} from '@ant-design/icons';
import { ProCard, StatisticCard } from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { List, Space, Tag, Typography } from 'antd';
import ReactECharts from 'echarts-for-react';
import { api } from '../api/mockApi';

export function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ['dashboard'], queryFn: api.dashboard });

  const trendOption = {
    color: ['#176b87'],
    tooltip: { trigger: 'axis' },
    grid: { left: 32, right: 16, top: 24, bottom: 28 },
    xAxis: { type: 'category', data: data?.onlineTrend.map((item) => item.day) ?? [] },
    yAxis: { type: 'value', min: 80, max: 100 },
    series: [
      {
        name: '在线率',
        type: 'line',
        smooth: true,
        areaStyle: { opacity: 0.12 },
        data: data?.onlineTrend.map((item) => item.value) ?? [],
      },
    ],
  };

  const statusOption = {
    color: ['#2f9e44', '#8c8c8c', '#d9480f', '#1c7ed6'],
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [
      {
        type: 'pie',
        radius: ['48%', '72%'],
        center: ['50%', '43%'],
        data: data?.statusDistribution ?? [],
      },
    ],
  };

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div className="page-heading">
        <div>
          <Typography.Title level={2}>运营总览</Typography.Title>
          <Typography.Text type="secondary">
            汇总场所、电梯、IoT 设备影子与机器人通行状态，支持面试现场无后端演示。
          </Typography.Text>
        </div>
      </div>

      <StatisticCard.Group loading={isLoading} className="metric-grid">
        <StatisticCard statistic={{ title: '接入场所', value: data?.metrics.companyTotal, prefix: <BankOutlined /> }} />
        <StatisticCard statistic={{ title: '电梯设备', value: data?.metrics.elevatorTotal, prefix: <ApartmentOutlined /> }} />
        <StatisticCard statistic={{ title: '电梯在线率', value: data?.metrics.onlineRate, suffix: '%', prefix: <CloudServerOutlined /> }} />
        <StatisticCard statistic={{ title: '故障电梯', value: data?.metrics.faultElevators, prefix: <AlertOutlined /> }} />
        <StatisticCard statistic={{ title: '机器人客户端', value: data?.metrics.robotTotal, prefix: <RobotOutlined /> }} />
      </StatisticCard.Group>

      <div className="dashboard-grid">
        <ProCard title="近 7 日在线率" bordered>
          <ReactECharts option={trendOption} style={{ height: 280 }} />
        </ProCard>
        <ProCard title="电梯状态分布" bordered>
          <ReactECharts option={statusOption} style={{ height: 280 }} />
        </ProCard>
      </div>

      <ProCard title="最近操作日志" bordered>
        <List
          loading={isLoading}
          dataSource={data?.auditLogs ?? []}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <Space>
                    <span>{item.action}</span>
                    <Tag color={item.result === 'success' ? 'green' : item.result === 'warning' ? 'orange' : 'red'}>
                      {item.result}
                    </Tag>
                  </Space>
                }
                description={`${item.actor} 对 ${item.target} 操作于 ${item.createdAt}`}
              />
            </List.Item>
          )}
        />
      </ProCard>
    </Space>
  );
}
