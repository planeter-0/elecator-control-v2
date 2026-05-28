export type Permission =
  | 'dashboard.view'
  | 'company.view'
  | 'company.create'
  | 'company.update'
  | 'elevator.view'
  | 'elevator.bind'
  | 'iot.view'
  | 'iot.shadow.update'
  | 'developer.view'
  | 'robot.view'
  | 'system.view'
  | 'system.user.update'
  | 'system.role.update';

export type RoleKey = 'admin' | 'operator' | 'auditor';

export type User = {
  id: string;
  name: string;
  account: string;
  role: RoleKey;
  companyScope: string[];
  permissions: Permission[];
  lastLogin: string;
};

export type Company = {
  id: string;
  code: string;
  name: string;
  type: 'hotel' | 'office' | 'community' | 'hospital';
  region: string;
  address: string;
  contact: string;
  phone: string;
  elevatorCount: number;
  onlineCount: number;
  status: 'active' | 'paused';
  createdAt: string;
};

export type Elevator = {
  id: string;
  companyCode: string;
  name: string;
  deviceCode: string;
  chipId: string;
  minFloor: number;
  maxFloor: number;
  authType: 'qr' | 'nfc' | 'robot' | 'mixed';
  currentStatus: 'online' | 'offline' | 'fault' | 'maintenance';
  lastHeartbeat: string;
};

export type IotDevice = {
  id: string;
  nodeId: string;
  deviceId: string;
  deviceName: string;
  appName: string;
  elevatorId: string;
  online: boolean;
  firmware: string;
  signal: number;
  lastReportedAt: string;
  shadow: ShadowProperty[];
};

export type ShadowProperty = {
  id: string;
  service: 'LiftCtrlService';
  attr: string;
  reported: string;
  desired: string;
  updatedAt: string;
};

export type Developer = {
  id: string;
  username: string;
  mobile: string;
  type: 'device-cloud' | 'cloud-cloud';
  active: boolean;
  robotCount: number;
  createdAt: string;
};

export type Robot = {
  id: string;
  developerId: string;
  clientName: string;
  mac: string;
  openId: string;
  enabled: boolean;
  tokenStatus: 'valid' | 'expired' | 'missing';
  createdAt: string;
};

export type MenuItem = {
  key: string;
  label: string;
  path: string;
  permission: Permission;
};

export type AuditLog = {
  id: string;
  actor: string;
  action: string;
  target: string;
  result: 'success' | 'warning' | 'failed';
  createdAt: string;
};
