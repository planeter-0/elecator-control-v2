import { Badge, Tag } from 'antd';
import type { Elevator } from '../types/domain';

const elevatorStatusMap: Record<
  Elevator['currentStatus'],
  { text: string; color: string; badge: 'success' | 'default' | 'error' | 'processing' }
> = {
  online: { text: '在线', color: 'green', badge: 'success' },
  offline: { text: '离线', color: 'default', badge: 'default' },
  fault: { text: '故障', color: 'red', badge: 'error' },
  maintenance: { text: '维保', color: 'blue', badge: 'processing' },
};

export function ElevatorStatusTag({ status }: { status: Elevator['currentStatus'] }) {
  const item = elevatorStatusMap[status];
  return <Tag color={item.color}>{item.text}</Tag>;
}

export function ElevatorStatusBadge({ status }: { status: Elevator['currentStatus'] }) {
  const item = elevatorStatusMap[status];
  return <Badge status={item.badge} text={item.text} />;
}

export function BoolTag({ value, trueText = '启用', falseText = '停用' }: { value: boolean; trueText?: string; falseText?: string }) {
  return <Tag color={value ? 'green' : 'red'}>{value ? trueText : falseText}</Tag>;
}
