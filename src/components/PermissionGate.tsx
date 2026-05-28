import type { PropsWithChildren } from 'react';
import { useAuthStore } from '../store/authStore';
import type { Permission } from '../types/domain';

type PermissionGateProps = PropsWithChildren<{
  permission: Permission;
  fallback?: React.ReactNode;
}>;

export function PermissionGate({ permission, fallback = null, children }: PermissionGateProps) {
  const allowed = useAuthStore((state) => state.hasPermission(permission));
  return allowed ? children : fallback;
}
