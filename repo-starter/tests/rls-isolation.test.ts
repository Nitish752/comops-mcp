import { describe, expect, it } from 'vitest';
import { withTenantContext } from '../src/db/tenant.js';

describe('TEST-SEC-001: Multi-tenant context fail-closed guard', () => {
  it('rejects empty or non-UUID tenantId before touching database', async () => {
    const mockPool = {} as never;
    await expect(withTenantContext(mockPool, '', async () => null)).rejects.toThrow('SECURITY_VIOLATION');
    await expect(withTenantContext(mockPool, 'not-a-uuid', async () => null)).rejects.toThrow('SECURITY_VIOLATION');
  });
});
