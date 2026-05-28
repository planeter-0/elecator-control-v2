import { describe, expect, it } from 'vitest';
import { api } from './mockApi';

describe('mock api', () => {
  it('logs in with demo account and returns permissions', async () => {
    const session = await api.login({ account: 'admin', password: '123456' });

    expect(session.token).toMatch(/^mock-token-/);
    expect(session.user.permissions).toContain('iot.shadow.update');
  });

  it('updates desired shadow value', async () => {
    const device = await api.iotDevice('iot-001');
    const target = device.shadow[0];

    await api.updateShadow(device.id, target.id, '0');
    const updated = await api.iotDevice(device.id);

    expect(updated.shadow[0].desired).toBe('0');
  });
});
