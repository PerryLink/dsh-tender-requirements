export interface RequirementPolicySnapshot {
  readonly snapshotId: string;
  readonly effectiveFrom: string;
  readonly effectiveTo: string;
  readonly minPassScoreBps: number;
}

export interface RequirementItem {
  readonly reqId: string;
  readonly mandatory: boolean;
  readonly weightBps: number;
  readonly satisfied: boolean;
}

export interface RequirementGateReport {
  readonly passedAllMandatory: boolean;
  readonly failedMandatoryIds: readonly string[];
  readonly achievedScoreBps: number;
  readonly eligible: boolean;
}

export interface DomainResultV1<T> {
  readonly schemaVersion: 'DomainResult/v1';
  readonly domain: 'tender-requirements';
  readonly pinnedSnapshotId: string;
  readonly data: T;
  readonly warnings: readonly string[];
}

export function evaluateTenderRequirementsV2(
  items: readonly RequirementItem[],
  snapshot: RequirementPolicySnapshot,
  asOfDate: string,
): DomainResultV1<RequirementGateReport> {
  const warnings: string[] = [];
  if (asOfDate < snapshot.effectiveFrom || asOfDate > snapshot.effectiveTo) {
    warnings.push(`Requirement policy snapshot ${snapshot.snapshotId} is outside effective period.`);
  }
  const failedMandatoryIds = items.filter((r) => r.mandatory && !r.satisfied).map((r) => r.reqId);
  const achievedScoreBps = items.reduce((acc, r) => acc + (r.satisfied ? r.weightBps : 0), 0);
  const passedAllMandatory = failedMandatoryIds.length === 0;
  const eligible = passedAllMandatory && achievedScoreBps >= snapshot.minPassScoreBps;

  return {
    schemaVersion: 'DomainResult/v1',
    domain: 'tender-requirements',
    pinnedSnapshotId: snapshot.snapshotId,
    data: {
      passedAllMandatory,
      failedMandatoryIds,
      achievedScoreBps,
      eligible,
    },
    warnings,
  };
}
