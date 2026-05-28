import dayjs from 'dayjs';
import {
  auditLogs,
  companies,
  developers,
  elevators,
  iotDevices,
  menuItems,
  roleLabels,
  robots,
  users,
} from '../data/mockData';
import type {
  Company,
  Elevator,
  Permission,
  ShadowProperty,
  User,
} from '../types/domain';

const delay = <T,>(payload: T, ms = 180) =>
  new Promise<T>((resolve) => {
    setTimeout(() => resolve(structuredClone(payload)), ms);
  });

const includes = (value: string, keyword?: string) =>
  !keyword || value.toLowerCase().includes(keyword.toLowerCase());

export type LoginPayload = {
  account: string;
  password: string;
};

export type LoginResult = {
  token: string;
  user: User;
};

export const api = {
  async login(payload: LoginPayload): Promise<LoginResult> {
    const user = users.find((item) => item.account === payload.account);
    if (!user || payload.password !== '123456') {
      throw new Error('账号或密码错误，演示账号密码均为 123456');
    }
    return delay({ token: `mock-token-${user.id}`, user });
  },

  async bootstrap(userId: string) {
    const user = users.find((item) => item.id === userId) ?? users[0];
    return delay({
      user,
      menus: menuItems.filter((item) => user.permissions.includes(item.permission)),
    });
  },

  async dashboard() {
    const onlineElevators = elevators.filter((item) => item.currentStatus === 'online').length;
    const faultElevators = elevators.filter((item) => item.currentStatus === 'fault').length;
    const onlineDevices = iotDevices.filter((item) => item.online).length;

    return delay({
      metrics: {
        companyTotal: companies.length,
        elevatorTotal: elevators.length,
        onlineRate: Math.round((onlineElevators / elevators.length) * 100),
        faultElevators,
        iotOnlineRate: Math.round((onlineDevices / iotDevices.length) * 100),
        robotTotal: robots.length,
      },
      statusDistribution: [
        { name: '在线', value: onlineElevators },
        { name: '离线', value: elevators.filter((item) => item.currentStatus === 'offline').length },
        { name: '故障', value: faultElevators },
        {
          name: '维保',
          value: elevators.filter((item) => item.currentStatus === 'maintenance').length,
        },
      ],
      onlineTrend: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map((day, index) => ({
        day,
        value: 88 + ((index * 7) % 10),
      })),
      auditLogs,
    });
  },

  async companies(params: { keyword?: string; status?: Company['status'] } = {}) {
    return delay(
      companies.filter(
        (item) =>
          includes(item.name, params.keyword) &&
          (!params.status || item.status === params.status),
      ),
    );
  },

  async elevators(params: { keyword?: string; companyCode?: string; status?: Elevator['currentStatus'] } = {}) {
    return delay(
      elevators.filter(
        (item) =>
          includes(`${item.name}${item.deviceCode}${item.chipId}`, params.keyword) &&
          (!params.companyCode || item.companyCode === params.companyCode) &&
          (!params.status || item.currentStatus === params.status),
      ),
    );
  },

  async iotDevices(params: { keyword?: string; online?: boolean } = {}) {
    return delay(
      iotDevices.filter(
        (item) =>
          includes(`${item.deviceName}${item.nodeId}${item.deviceId}`, params.keyword) &&
          (params.online === undefined || item.online === params.online),
      ),
    );
  },

  async iotDevice(id: string) {
    const device = iotDevices.find((item) => item.id === id);
    if (!device) throw new Error('设备不存在');
    return delay(device);
  },

  async updateShadow(deviceId: string, shadowId: string, desired: string) {
    const device = iotDevices.find((item) => item.id === deviceId);
    if (!device) throw new Error('设备不存在');
    const shadow = device.shadow.find((item) => item.id === shadowId);
    if (!shadow) throw new Error('设备影子属性不存在');
    shadow.desired = desired;
    shadow.updatedAt = dayjs().format('YYYY-MM-DD HH:mm:ss');
    return delay(shadow);
  },

  async developers(params: { keyword?: string; active?: boolean } = {}) {
    return delay(
      developers.filter(
        (item) =>
          includes(`${item.username}${item.mobile}`, params.keyword) &&
          (params.active === undefined || item.active === params.active),
      ),
    );
  },

  async robots(params: { keyword?: string; developerId?: string } = {}) {
    return delay(
      robots.filter(
        (item) =>
          includes(`${item.clientName}${item.mac}${item.openId}`, params.keyword) &&
          (!params.developerId || item.developerId === params.developerId),
      ),
    );
  },

  async system() {
    return delay({
      users,
      roles: Object.entries(roleLabels).map(([key, label]) => ({
        key,
        label,
        userCount: users.filter((user) => user.role === key).length,
        permissions: users.find((user) => user.role === key)?.permissions ?? ([] as Permission[]),
      })),
      configs: [
        { key: 'visitor.qrcode.ttl', name: '访客二维码有效期', value: '30 分钟' },
        { key: 'iot.shadow.sync.retry', name: '设备影子重试次数', value: '3 次' },
        { key: 'alarm.heartbeat.timeout', name: '心跳异常阈值', value: '120 秒' },
      ],
    });
  },

  helpers: {
    companyName(companyCode: string) {
      return companies.find((item) => item.code === companyCode)?.name ?? companyCode;
    },
    developerName(developerId: string) {
      return developers.find((item) => item.id === developerId)?.username ?? developerId;
    },
    elevatorName(elevatorId: string) {
      return elevators.find((item) => item.id === elevatorId)?.name ?? elevatorId;
    },
    shadowDiff(shadow: ShadowProperty) {
      return shadow.reported === shadow.desired ? 'synced' : 'pending';
    },
  },
};

export type MockApi = typeof api;
