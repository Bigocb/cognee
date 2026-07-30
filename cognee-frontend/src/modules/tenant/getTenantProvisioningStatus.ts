// Open-source stub — the SaaS version polls pod-provisioning status for a
// tenant's dedicated workspace. Local mode has no provisioning step (the
// backend is already running), so this always reports ready. No client code
// calls the /api/tenant-provisioning-status route it backs in local mode;
// this exists purely so the route handler compiles.
export interface TenantProvisioningStatus {
  ready: boolean;
}

export default async function getTenantProvisioningStatus(
  _tenantId: string,
): Promise<TenantProvisioningStatus> {
  return { ready: true };
}
