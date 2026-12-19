import { describe, it, expect } from 'vitest';
import { evaluateTenderRequirementsV2 } from '../src/v2-domain-ops.js';

describe('dsh-tender-requirements v2 domain ops', () => {
  it('enforces mandatory gate and computes weighted score', () => {
    const res = evaluateTenderRequirementsV2(
      [
        { reqId: 'R1', mandatory: true, weightBps: 4000, satisfied: true },
        { reqId: 'R2', mandatory: true, weightBps: 4000, satisfied: false },
        { reqId: 'R3', mandatory: false, weightBps: 2000, satisfied: true },
      ],
      {
        snapshotId: 'req-2026',
        effectiveFrom: '2026-01-01',
        effectiveTo: '2026-12-31',
        minPassScoreBps: 6000,
      },
      '2026-06-01',
    );
    expect(res.schemaVersion).toBe('DomainResult/v1');
    expect(res.data.passedAllMandatory).toBe(false);
    expect(res.data.failedMandatoryIds).toEqual(['R2']);
    expect(res.data.achievedScoreBps).toBe(6000);
    expect(res.data.eligible).toBe(false);
  });
});
